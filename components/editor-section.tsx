"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"
import { Upload, ImageIcon, X, Sparkles, Banana, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

export function EditorSection() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [model, setModel] = useState("nano-banana")
  const [batchMode, setBatchMode] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [generationError, setGenerationError] = useState<string | null>(null)

  const handleImageUpload = useCallback((file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) handleImageUpload(file)
    },
    [handleImageUpload],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) handleImageUpload(file)
    },
    [handleImageUpload],
  )

  const handleAddImageClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage || !prompt) return
    setIsGenerating(true)
    setGenerationError(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          image: uploadedImage,
          model,
        }),
      })

      const data = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(data?.error ?? "Failed to generate the image")
      }

      if (!data?.imageUrl) {
        throw new Error("No image was returned by the API")
      }

      setGeneratedImages((prev) => [data.imageUrl, ...prev].slice(0, 6))
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error"
      setGenerationError(message)
    } finally {
      setIsGenerating(false)
    }
  }, [uploadedImage, prompt, model])

  const removeImage = () => {
    setUploadedImage(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <section id="editor" className="border-t bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-banana">Get Started</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Try The AI Editor</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Experience the power of Nano Banana&apos;s natural language image editing. Transform any photo with simple
            text commands.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          {/* Input Panel */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-banana" />
                Prompt Engine
              </CardTitle>
              <p className="text-sm text-muted-foreground">Transform your image with AI-powered editing</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Model Selection */}
              <div className="space-y-2">
                <Label>AI Model Selection</Label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nano-banana">
                      <span className="flex items-center gap-2">
                        <Banana className="h-4 w-4 text-banana" />
                        Nano Banana
                      </span>
                    </SelectItem>
                    <SelectItem value="nano-banana-pro">Nano Banana Pro</SelectItem>
                    <SelectItem value="seedream">SeeDream 4</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Different models offer unique characteristics and styles
                </p>
              </div>

              {/* Batch Mode */}
              <div className="flex items-center justify-between rounded-lg border border-border/50 p-4">
                <div className="space-y-0.5">
                  <Label className="flex items-center gap-2">
                    Batch Processing
                    <span className="rounded bg-banana/20 px-1.5 py-0.5 text-xs text-banana">Pro</span>
                  </Label>
                  <p className="text-xs text-muted-foreground">Enable batch mode to process multiple images at once</p>
                </div>
                <Switch checked={batchMode} onCheckedChange={setBatchMode} />
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label>Reference Image</Label>
                {uploadedImage ? (
                  <div className="relative overflow-hidden rounded-lg border border-border/50">
                    <img
                      src={uploadedImage || "/placeholder.svg"}
                      alt="Uploaded"
                      className="h-48 w-full object-cover"
                    />
                    <button
                      onClick={removeImage}
                      className="absolute right-2 top-2 rounded-full bg-background/80 p-1.5 backdrop-blur transition-colors hover:bg-background"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`relative flex min-h-[12rem] flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
                      isDragging
                        ? "border-banana bg-banana/10"
                        : "border-border/50 hover:border-banana/50 hover:bg-muted/50"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <Upload className="mb-3 h-8 w-8 text-muted-foreground" />
                    <Button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        handleAddImageClick()
                      }}
                      className="text-sm"
                      size="sm"
                    >
                      Add Image
                    </Button>
                    <p className="mt-2 text-xs text-muted-foreground">Max 10MB • JPG, PNG</p>
                    <p className="text-xs text-muted-foreground">or drag & drop directly onto the box</p>
                  </div>
                )}
              </div>

              {/* Prompt Input */}
              <div className="space-y-2">
                <Label>Main Prompt</Label>
                <Textarea
                  placeholder="Describe how you want to transform your image..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-24 resize-none"
                />
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={!uploadedImage || !prompt || isGenerating}
                className="w-full bg-banana text-banana-foreground hover:bg-banana/90"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Now
                    <Sparkles className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              {generationError ? (
                <p className="text-sm text-destructive-foreground">{generationError}</p>
              ) : null}
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-banana" />
                Output Gallery
              </CardTitle>
              <p className="text-sm text-muted-foreground">Your ultra-fast AI creations appear here instantly</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {generatedImages.length === 0 ? (
                <div className="flex h-80 flex-col items-center justify-center rounded-lg border border-dashed border-border/50 bg-muted/30">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-banana/10">
                    <Banana className="h-8 w-8 text-banana" />
                  </div>
                  <p className="mt-4 font-medium">Ready for instant generation</p>
                  <p className="mt-1 text-sm text-muted-foreground">Upload an image and drop in a prompt</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {generatedImages.map((imageUrl, index) => (
                    <div
                      key={`${imageUrl}-${index}`}
                      className="flex flex-col overflow-hidden rounded-lg border border-border/50 bg-card/60 shadow-sm"
                    >
                      <div className="relative h-48 w-full">
                        <img
                          src={imageUrl}
                          alt={`AI generation ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent" />
                      </div>
                      <div className="flex items-center justify-between px-3 py-2 text-xs uppercase tracking-wider text-muted-foreground">
                        <span>Gemini 2.5 Flash Image</span>
                        <span>AI</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
