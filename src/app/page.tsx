'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { toPng } from 'html-to-image'
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Twitter, 
  Download,
  LayoutTemplate,
  ChevronDown,
  Palette,
  Save,
  FolderOpen,
  Trash2,
  Plus,
  Wand2,
  Layers,
  Check,
  X,
  Loader2,
  Image
} from 'lucide-react'

type Platform = 'facebook' | 'instagram' | 'instagram-story' | 'tiktok' | 'linkedin' | 'google' | 'youtube' | 'twitter'

interface AdData {
  headline: string
  bodyText: string
  ctaText: string
  displayUrl: string
  imageUrl: string
  profileName: string
  profileImage: string
}

interface BrandKit {
  name: string
  colors: string[]
  logo: string
  fonts: string[]
}

interface Template {
  id: string
  name: string
  platform: Platform
  adData: AdData
  createdAt: number
}

interface GeneratedImage {
  url: string
  prompt: string
}

const platforms: { id: Platform; name: string; icon: typeof Facebook }[] = [
  { id: 'facebook', name: 'Facebook', icon: Facebook },
  { id: 'instagram', name: 'Instagram', icon: Instagram },
  { id: 'instagram-story', name: 'Instagram Story', icon: Instagram },
  { id: 'tiktok', name: 'TikTok', icon: Instagram },
  { id: 'linkedin', name: 'LinkedIn', icon: Linkedin },
  { id: 'google', name: 'Google Ads', icon: Youtube },
  { id: 'youtube', name: 'YouTube', icon: Youtube },
  { id: 'twitter', name: 'X / Twitter', icon: Twitter },
]

const defaultAdData: AdData = {
  headline: 'Transform Your Business Today',
  bodyText: 'Discover how our solutions can help you achieve unprecedented growth.',
  ctaText: 'Learn More',
  displayUrl: 'yourwebsite.com',
  imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop',
  profileName: 'Your Brand',
  profileImage: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
}

const CTA_OPTIONS = ['Learn More', 'Sign Up', 'Shop Now', 'Get Started', 'Contact Us', 'Download', 'Apply Now', 'Book Now']

const SIZE_PRESETS: Record<string, { width: number; height: number; label: string }> = {
  'facebook-feed': { width: 1080, height: 1080, label: 'Facebook Feed (1:1)' },
  'facebook-landscape': { width: 1200, height: 628, label: 'Facebook Landscape (1.91:1)' },
  'instagram-feed': { width: 1080, height: 1080, label: 'Instagram Feed (1:1)' },
  'instagram-portrait': { width: 1080, height: 1350, label: 'Instagram Portrait (4:5)' },
  'instagram-story': { width: 1080, height: 1920, label: 'Instagram Story (9:16)' },
  'tiktok': { width: 1080, height: 1920, label: 'TikTok (9:16)' },
  'linkedin': { width: 1200, height: 627, label: 'LinkedIn (1.91:1)' },
  'google-display-300x250': { width: 300, height: 250, label: 'Google Display (300x250)' },
  'google-display-728x90': { width: 728, height: 90, label: 'Google Display (728x90)' },
  'twitter': { width: 1200, height: 675, label: 'Twitter (16:9)' },
}

export default function Home() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('facebook')
  const [adData, setAdData] = useState<AdData>(defaultAdData)
  const [imageInput, setImageInput] = useState(defaultAdData.imageUrl)
  const previewRef = useRef<HTMLDivElement>(null)
  
  const [templates, setTemplates] = useState<Template[]>([])
  const [templateName, setTemplateName] = useState('')
  const [showTemplateModal, setShowTemplateModal] = useState(false)
  const [showBrandModal, setShowBrandModal] = useState(false)
  
  const [brandKit, setBrandKit] = useState<BrandKit>({
    name: 'Default Brand',
    colors: ['#6366f1', '#818cf8'],
    logo: '',
    fonts: ['Inter']
  })
  
  const [pixelPrompt, setPixelPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([])
  
  const [showBulkModal, setShowBulkModal] = useState(false)
  const [bulkVariants, setBulkVariants] = useState<string[]>([''])
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null)
  const [adImageFile, setAdImageFile] = useState<File | null>(null)

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setProfileImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        updateAdData('profileImage', reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAdImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAdImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        updateAdData('imageUrl', reader.result as string)
        setImageInput(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  useEffect(() => {
    const savedTemplates = localStorage.getItem('admockup-templates')
    const savedBrand = localStorage.getItem('admockup-brand')
    if (savedTemplates) setTemplates(JSON.parse(savedTemplates))
    if (savedBrand) setBrandKit(JSON.parse(savedBrand))
  }, [])

  const saveTemplates = (newTemplates: Template[]) => {
    setTemplates(newTemplates)
    localStorage.setItem('admockup-templates', JSON.stringify(newTemplates))
  }

  const handleDownload = useCallback(async () => {
    if (previewRef.current) {
      try {
        const dataUrl = await toPng(previewRef.current, { quality: 1, pixelRatio: 2, backgroundColor: '#1a1a1a' })
        const link = document.createElement('a')
        link.download = `ad-mockup-${selectedPlatform}-${Date.now()}.png`
        link.href = dataUrl
        link.click()
      } catch (err) { console.error('Failed to download:', err) }
    }
  }, [selectedPlatform])

  const updateAdData = (field: keyof AdData, value: string) => {
    setAdData(prev => ({ ...prev, [field]: value }))
  }

  const handleImageUrlSubmit = () => {
    updateAdData('imageUrl', imageInput)
  }

  const saveTemplate = () => {
    if (!templateName.trim()) return
    const newTemplate: Template = {
      id: Date.now().toString(),
      name: templateName,
      platform: selectedPlatform,
      adData: { ...adData },
      createdAt: Date.now()
    }
    saveTemplates([...templates, newTemplate])
    setTemplateName('')
    setShowTemplateModal(false)
  }

  const loadTemplate = (template: Template) => {
    setSelectedPlatform(template.platform)
    setAdData(template.adData)
    setImageInput(template.adData.imageUrl)
  }

  const deleteTemplate = (id: string) => {
    saveTemplates(templates.filter(t => t.id !== id))
  }

  const saveBrandKit = () => {
    localStorage.setItem('admockup-brand', JSON.stringify(brandKit))
    setShowBrandModal(false)
  }

  const generateWithPixel = async () => {
    if (!pixelPrompt.trim()) return
    setIsGenerating(true)
    try {
      const fallbackUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(pixelPrompt)}?width=800&height=800&nologo=true`
      const newImage: GeneratedImage = { url: fallbackUrl, prompt: pixelPrompt }
      setGeneratedImages([newImage, ...generatedImages])
      updateAdData('imageUrl', fallbackUrl)
      setImageInput(fallbackUrl)
    } catch (err) { console.error('Pixel generation failed:', err) }
    setIsGenerating(false)
  }

  const generateBulkVariants = () => {
    const variants = bulkVariants.filter(v => v.trim())
    if (variants.length === 0) return
    const newTemplates: Template[] = variants.map((variant, i) => ({
      id: Date.now().toString() + i,
      name: `Variant ${i + 1}: ${variant.slice(0, 20)}...`,
      platform: selectedPlatform,
      adData: { ...adData, headline: variant },
      createdAt: Date.now()
    }))
    saveTemplates([...templates, ...newTemplates])
    setShowBulkModal(false)
    setBulkVariants([''])
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <header className="h-16 border-b border-[#2a2a2a] px-6 flex items-center justify-between bg-[#0f0f0f] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#818cf8] flex items-center justify-center">
            <Palette className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-semibold">AdMockup Pro</h1>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowBrandModal(true)} className="flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] rounded-lg text-sm">
            <Palette className="w-4 h-4" /> Brand
          </button>
          <button onClick={() => setShowTemplateModal(true)} className="flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] rounded-lg text-sm">
            <Save className="w-4 h-4" /> Templates
          </button>
          <button onClick={() => setShowBulkModal(true)} className="flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] rounded-lg text-sm">
            <Layers className="w-4 h-4" /> A/B
          </button>
          <button onClick={handleDownload} className="flex items-center gap-2 px-4 py-2 bg-[#6366f1] hover:bg-[#818cf8] rounded-lg font-medium">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Sidebar - Platform Selection */}
        <aside className="w-64 border-r border-[#2a2a2a] p-4 overflow-y-auto">
          <h2 className="text-sm font-medium text-[#a1a1aa] mb-3 uppercase tracking-wider">Platforms</h2>
          <div className="grid grid-cols-2 gap-2">
            {platforms.map((platform) => {
              const Icon = platform.icon
              return (
                <button
                  key={platform.id}
                  onClick={() => setSelectedPlatform(platform.id)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                    selectedPlatform === platform.id 
                      ? 'bg-[#6366f1]/20 border-2 border-[#6366f1]' 
                      : 'bg-[#1a1a1a] border-2 border-transparent hover:border-[#3a3a3a]'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${selectedPlatform === platform.id ? 'text-[#818cf8]' : 'text-[#a1a1aa]'}`} />
                  <span className="text-xs text-[#a1a1aa]">{platform.name}</span>
                </button>
              )
            })}
          </div>
        </aside>

        {/* Main Content - Preview */}
        <main className="flex-1 p-8 overflow-y-auto flex items-start justify-center bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a]">
          <div ref={previewRef} className="bg-[#1a1a1a] rounded-2xl p-6 shadow-2xl max-w-lg w-full">
            {selectedPlatform === 'facebook' && <FacebookPreview ad={adData} />}
            {selectedPlatform === 'instagram' && <InstagramPreview ad={adData} />}
            {selectedPlatform === 'instagram-story' && <InstagramStoryPreview ad={adData} />}
            {selectedPlatform === 'tiktok' && <TikTokPreview ad={adData} />}
            {selectedPlatform === 'linkedin' && <LinkedInPreview ad={adData} />}
            {selectedPlatform === 'google' && <GooglePreview ad={adData} />}
            {selectedPlatform === 'youtube' && <YouTubePreview ad={adData} />}
            {selectedPlatform === 'twitter' && <TwitterPreview ad={adData} />}
          </div>
        </main>

        {/* Right Sidebar - Editor */}
        <aside className="w-80 border-l border-[#2a2a2a] p-4 overflow-y-auto bg-[#0f0f0f]">
          <h2 className="text-sm font-medium text-[#a1a1aa] mb-4 uppercase tracking-wider flex items-center gap-2">
            <LayoutTemplate className="w-4 h-4" />
            Edit Ad
          </h2>

          <div className="space-y-4">
            {/* Profile */}
            <div className="space-y-2">
              <label className="text-xs text-[#a1a1aa]">Profile Name</label>
              <input
                type="text"
                value={adData.profileName}
                onChange={(e) => updateAdData('profileName', e.target.value)}
                className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none"
              />
            </div>

            {/* Profile Image URL */}
            <div className="space-y-2">
              <label className="text-xs text-[#a1a1aa]">Profile Image</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={adData.profileImage}
                  onChange={(e) => updateAdData('profileImage', e.target.value)}
                  placeholder="URL or upload"
                  className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none"
                />
                <label className="px-3 py-2 bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg cursor-pointer transition-colors">
                  <input type="file" accept="image/*" onChange={handleProfileImageUpload} className="hidden" />
                  <Image className="w-4 h-4" />
                </label>
              </div>
              {profileImageFile && (
                <p className="text-xs text-[#22c55e]">✓ {profileImageFile.name}</p>
              )}
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <label className="text-xs text-[#a1a1aa]">Headline</label>
              <input
                type="text"
                value={adData.headline}
                onChange={(e) => updateAdData('headline', e.target.value)}
                className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none"
              />
            </div>

            {/* Body Text */}
            <div className="space-y-2">
              <label className="text-xs text-[#a1a1aa]">Body Text</label>
              <textarea
                value={adData.bodyText}
                onChange={(e) => updateAdData('bodyText', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none resize-none"
              />
            </div>

            {/* CTA Button */}
            <div className="space-y-2">
              <label className="text-xs text-[#a1a1aa]">CTA Button Text</label>
              <select
                value={adData.ctaText}
                onChange={(e) => updateAdData('ctaText', e.target.value)}
                className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none"
              >
                <option>Learn More</option>
                <option>Sign Up</option>
                <option>Shop Now</option>
                <option>Get Started</option>
                <option>Contact Us</option>
                <option>Download</option>
                <option>Apply Now</option>
                <option>Book Now</option>
              </select>
            </div>

            {/* Display URL */}
            <div className="space-y-2">
              <label className="text-xs text-[#a1a1aa]">Display URL</label>
              <input
                type="text"
                value={adData.displayUrl}
                onChange={(e) => updateAdData('displayUrl', e.target.value)}
                className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none"
              />
            </div>

            {/* Ad Image */}
            <div className="space-y-2">
              <label className="text-xs text-[#a1a1aa]">Ad Image</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={imageInput}
                  onChange={(e) => setImageInput(e.target.value)}
                  placeholder="URL or upload"
                  className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none"
                />
                <button
                  onClick={handleImageUrlSubmit}
                  className="px-3 py-2 bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg transition-colors"
                >
                  <Check className="w-4 h-4" />
                </button>
                <label className="px-3 py-2 bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg cursor-pointer transition-colors">
                  <input type="file" accept="image/*" onChange={handleAdImageUpload} className="hidden" />
                  <Image className="w-4 h-4" />
                </label>
              </div>
              {adImageFile && (
                <p className="text-xs text-[#22c55e]">✓ {adImageFile.name}</p>
              )}
            </div>

            {/* AI Image Generator */}
            <div className="space-y-2 p-3 bg-[#1a1a1a] rounded-lg border border-[#2a2a2a]">
              <label className="text-xs text-[#a1a1aa] flex items-center gap-2">
                <Wand2 className="w-3 h-3 text-[#818cf8]" /> Generate with AI
              </label>
              <textarea
                value={pixelPrompt}
                onChange={(e) => setPixelPrompt(e.target.value)}
                placeholder="Describe the image you want... (e.g., 'happy people working in modern office')"
                rows={2}
                className="w-full px-3 py-2 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none resize-none"
              />
              <button
                onClick={generateWithPixel}
                disabled={isGenerating || !pixelPrompt.trim()}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-[#6366f1] to-[#818cf8] hover:opacity-90 disabled:opacity-50 rounded-lg font-medium"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                Generate Image
              </button>
              {generatedImages.length > 0 && (
                <div className="flex gap-2 mt-2 overflow-x-auto pb-2">
                  {generatedImages.slice(0, 5).map((img, i) => (
                    <button
                      key={i}
                      onClick={() => { updateAdData('imageUrl', img.url); setImageInput(img.url) }}
                      className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 border-transparent hover:border-[#6366f1] transition-colors"
                    >
                      <img src={img.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Size Presets */}
            <div className="space-y-2">
              <label className="text-xs text-[#a1a1aa]">Size Preset</label>
              <select className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none">
                <option value="">Custom Size</option>
                {Object.entries(SIZE_PRESETS).map(([key, preset]) => (
                  <option key={key} value={key}>{preset.label}</option>
                ))}
              </select>
            </div>
          </div>
        </aside>
      </div>

      {/* Template Modal */}
      {showTemplateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#1a1a1a] rounded-xl p-6 w-96 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Save Template</h3>
              <button onClick={() => setShowTemplateModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <input
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="Template name..."
              className="w-full px-3 py-2 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none mb-4"
            />
            <button
              onClick={saveTemplate}
              disabled={!templateName.trim()}
              className="w-full py-2 bg-[#6366f1] hover:bg-[#818cf8] disabled:opacity-50 rounded-lg font-medium"
            >
              Save
            </button>
            {templates.length > 0 && (
              <>
                <div className="border-t border-[#2a2a2a] my-4" />
                <h4 className="text-sm font-medium mb-2">Saved Templates</h4>
                <div className="space-y-2">
                  {templates.map((template) => (
                    <div key={template.id} className="flex items-center gap-2 p-2 bg-[#0f0f0f] rounded-lg">
                      <button onClick={() => loadTemplate(template)} className="flex-1 text-left text-sm">
                        <span className="font-medium">{template.name}</span>
                        <span className="text-[#a1a1aa] ml-2">({template.platform})</span>
                      </button>
                      <button onClick={() => deleteTemplate(template.id)}><Trash2 className="w-4 h-4 text-red-400" /></button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Brand Kit Modal */}
      {showBrandModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#1a1a1a] rounded-xl p-6 w-96">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Brand Kit</h3>
              <button onClick={() => setShowBrandModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#a1a1aa]">Brand Name</label>
                <input type="text" value={brandKit.name} onChange={(e) => setBrandKit({ ...brandKit, name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none" />
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa]">Brand Colors (comma separated)</label>
                <input type="text" value={brandKit.colors.join(', ')} onChange={(e) => setBrandKit({ ...brandKit, colors: e.target.value.split(',').map(c => c.trim()) })}
                  className="w-full px-3 py-2 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none" />
                <div className="flex gap-2 mt-2">
                  {brandKit.colors.map((color, i) => <div key={i} className="w-8 h-8 rounded-lg border border-[#2a2a2a]" style={{ backgroundColor: color }} />)}
                </div>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa]">Logo URL</label>
                <input type="text" value={brandKit.logo} onChange={(e) => setBrandKit({ ...brandKit, logo: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none" />
              </div>
              <button onClick={saveBrandKit} className="w-full py-2 bg-[#6366f1] hover:bg-[#818cf8] rounded-lg font-medium">Save Brand Kit</button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Generator Modal */}
      {showBulkModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#1a1a1a] rounded-xl p-6 w-96">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">A/B Test Generator</h3>
              <button onClick={() => setShowBulkModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-[#a1a1aa] mb-4">Enter headline variations to generate A/B test variants.</p>
            <div className="space-y-2 mb-4">
              {bulkVariants.map((variant, i) => (
                <div key={i} className="flex gap-2">
                  <input type="text" value={variant} onChange={(e) => { const newV = [...bulkVariants]; newV[i] = e.target.value; setBulkVariants(newV) }}
                    placeholder={`Variant ${i + 1}...`} className="flex-1 px-3 py-2 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none" />
                  {bulkVariants.length > 1 && <button onClick={() => setBulkVariants(bulkVariants.filter((_, idx) => idx !== i))} className="p-2 hover:bg-[#2a2a2a] rounded-lg"><X className="w-4 h-4" /></button>}
                </div>
              ))}
              <button onClick={() => setBulkVariants([...bulkVariants, ''])} className="flex items-center gap-2 text-sm text-[#818cf8]">
                <Plus className="w-4 h-4" /> Add Variant
              </button>
            </div>
            <button onClick={generateBulkVariants} className="w-full py-2 bg-[#6366f1] hover:bg-[#818cf8] rounded-lg font-medium">
              Generate {bulkVariants.filter(v => v.trim()).length} Variants
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// Platform-specific preview components

function FacebookPreview({ ad }: { ad: AdData }) {
  return (
    <div className="bg-white rounded-lg text-black">
      {/* Header */}
      <div className="p-3 flex items-center gap-2">
        <img src={ad.profileImage} alt="" className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-sm">{ad.profileName}</p>
          <p className="text-xs text-gray-500">Sponsored <span>🌐</span></p>
        </div>
      </div>
      {/* Text */}
      <p className="px-3 pb-2 text-sm">{ad.bodyText}</p>
      {/* Image */}
      <img src={ad.imageUrl} alt="" className="w-full aspect-[1.91/1] object-cover" />
      {/* CTA Bar */}
      <div className="p-3 bg-gray-100 flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-500 uppercase">{ad.displayUrl}</p>
          <p className="font-semibold text-lg">{ad.headline}</p>
        </div>
        <button className="px-4 py-2 bg-gray-200 rounded font-semibold text-sm">{ad.ctaText}</button>
      </div>
    </div>
  )
}

function InstagramPreview({ ad }: { ad: AdData }) {
  return (
    <div className="bg-white rounded-lg text-black max-w-[400px] mx-auto">
      {/* Header */}
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={ad.profileImage} alt="" className="w-8 h-8 rounded-full object-cover" />
          <div className="flex items-center gap-1">
            <span className="font-semibold text-sm">{ad.profileName.replace(/\s+/g, '').toLowerCase()}</span>
            <svg className="w-3 h-3 text-gray-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-5-5 1.41-1.41L11 14.17l7.59-7.59L20 8l-9 9z"/></svg>
          </div>
        </div>
        <span className="text-xs text-gray-500">Sponsored</span>
      </div>
      {/* Image */}
      <img src={ad.imageUrl} alt="" className="w-full aspect-square object-cover" />
      {/* Actions */}
      <div className="p-3">
        <div className="flex gap-4 mb-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
        </div>
        <p className="text-sm"><span className="font-semibold">{ad.profileName.replace(/\s+/g, '').toLowerCase()}</span> {ad.bodyText.slice(0, 80)}...</p>
        <button className="mt-2 w-full py-2 bg-[#0095f6] text-white font-semibold rounded">{ad.ctaText}</button>
      </div>
    </div>
  )
}

function InstagramStoryPreview({ ad }: { ad: AdData }) {
  return (
    <div className="bg-black rounded-lg text-white overflow-hidden relative" style={{ aspectRatio: '9/16' }}>
      <img src={ad.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      {/* Header */}
      <div className="absolute top-4 left-4 right-4 flex items-center gap-2">
        <img src={ad.profileImage} alt="" className="w-8 h-8 rounded-full border-2 border-white" />
        <span className="font-semibold text-sm">{ad.profileName}</span>
        <span className="text-xs text-white/70">Sponsored</span>
      </div>
      {/* Swipe Up */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center">
        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-2 mx-auto">
          <ChevronDown className="w-6 h-6" />
        </div>
        <span className="text-sm font-semibold">{ad.ctaText}</span>
      </div>
    </div>
  )
}

function TikTokPreview({ ad }: { ad: AdData }) {
  return (
    <div className="bg-black rounded-lg text-white overflow-hidden relative" style={{ aspectRatio: '9/16' }}>
      <img src={ad.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      {/* Right Side Actions */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center gap-4">
        <img src={ad.profileImage} alt="" className="w-10 h-10 rounded-full border-2 border-white" />
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
            <span className="text-black text-lg">❤️</span>
          </div>
          <span className="text-xs mt-1">2.4K</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
            <span className="text-black text-lg">💬</span>
          </div>
          <span className="text-xs mt-1">128</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
            <span className="text-black text-lg">↗️</span>
          </div>
          <span className="text-xs mt-1">Share</span>
        </div>
      </div>
      {/* Bottom Info */}
      <div className="absolute bottom-4 left-4 right-16">
        <p className="font-semibold mb-1">@{ad.profileName.replace(/\s+/g, '').toLowerCase()}</p>
        <p className="text-sm mb-2">{ad.bodyText.slice(0, 60)}...</p>
        <div className="flex items-center gap-2">
          <Image className="w-4 h-4" />
          <span className="text-sm">{ad.ctaText}</span>
        </div>
      </div>
    </div>
  )
}

function LinkedInPreview({ ad }: { ad: AdData }) {
  return (
    <div className="bg-white rounded-lg text-black border border-gray-200">
      {/* Header */}
      <div className="p-3 flex gap-2">
        <img src={ad.profileImage} alt="" className="w-12 h-12 rounded object-cover" />
        <div>
          <p className="font-semibold text-sm">{ad.profileName}</p>
          <p className="text-xs text-gray-500">Promoted</p>
        </div>
      </div>
      {/* Text */}
      <p className="px-3 pb-2 text-sm">{ad.bodyText}</p>
      {/* Image */}
      <img src={ad.imageUrl} alt="" className="w-full aspect-[1.91/1] object-cover" />
      {/* CTA */}
      <div className="p-3 flex justify-between items-center border-t">
        <div>
          <p className="font-semibold">{ad.headline}</p>
          <p className="text-xs text-gray-500">{ad.displayUrl}</p>
        </div>
        <button className="px-4 py-1.5 bg-[#0a66c2] text-white font-semibold rounded-full text-sm">{ad.ctaText}</button>
      </div>
    </div>
  )
}

function GooglePreview({ ad }: { ad: AdData }) {
  return (
    <div className="bg-white rounded-lg text-black p-4">
      <div className="flex gap-4">
        <img src={ad.imageUrl} alt="" className="w-24 h-24 object-cover rounded" />
        <div className="flex-1">
          <div className="flex items-center gap-1 mb-1">
            <img src={ad.profileImage} alt="" className="w-4 h-4 rounded" />
            <span className="text-xs text-gray-500">{ad.profileName}</span>
            <span className="text-xs text-gray-400">Ad</span>
          </div>
          <p className="font-semibold text-sm mb-1">{ad.headline}</p>
          <p className="text-xs text-gray-600 mb-2">{ad.bodyText.slice(0, 60)}...</p>
          <button className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded">{ad.ctaText}</button>
        </div>
      </div>
    </div>
  )
}

function YouTubePreview({ ad }: { ad: AdData }) {
  return (
    <div className="bg-white rounded-lg text-black overflow-hidden">
      <div className="relative">
        <img src={ad.imageUrl} alt="" className="w-full aspect-video object-cover" />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1 rounded">0:15</div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-black border-b-[10px] border-b-transparent ml-1" />
          </div>
        </div>
      </div>
      <div className="p-3 flex gap-2">
        <img src={ad.profileImage} alt="" className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1">
          <p className="font-semibold text-sm line-clamp-2">{ad.headline}</p>
          <p className="text-xs text-gray-500 mt-1">{ad.profileName}</p>
          <p className="text-xs text-gray-500">1.2M views • 2 days ago</p>
        </div>
        <button className="px-3 py-1 bg-gray-100 text-black font-semibold text-sm rounded">{ad.ctaText}</button>
      </div>
    </div>
  )
}

function TwitterPreview({ ad }: { ad: AdData }) {
  return (
    <div className="bg-black border border-[#2f3336] rounded-lg text-white p-4">
      {/* Header */}
      <div className="flex gap-3">
        <img src={ad.profileImage} alt="" className="w-12 h-12 rounded-full object-cover" />
        <div className="flex-1">
          <div className="flex items-center gap-1">
            <span className="font-semibold">{ad.profileName}</span>
            <svg className="w-4 h-4 text [#1d9bf0]" viewBox="0 0 24 24" fill="currentColor"><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z"/></svg>
            <span className="text-[#71767b]">@{ad.profileName.replace(/\s+/g, '').toLowerCase()}</span>
            <span className="text-[#71767b]">·</span>
            <span className="text-[#71767b]">Promoted</span>
          </div>
        </div>
      </div>
      {/* Text */}
      <p className="mt-3 text-[15px]">{ad.bodyText}</p>
      {/* Image */}
      <div className="mt-3 rounded-2xl overflow-hidden border border-[#2f3336]">
        <img src={ad.imageUrl} alt="" className="w-full aspect-[1.91/1] object-cover" />
        <div className="p-3 border-t border-[#2f3336]">
          <p className="text-[#71767b] text-sm">{ad.displayUrl}</p>
          <p className="font-semibold">{ad.headline}</p>
        </div>
      </div>
      {/* Actions */}
      <div className="flex justify-between mt-3 text-[#71767b]">
        <div className="flex items-center gap-2 text-sm">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
          <span>24</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          <span>8</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          <span>142</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
        </div>
      </div>
    </div>
  )
}
