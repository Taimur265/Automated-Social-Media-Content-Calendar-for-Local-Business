"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Loader2, Copy, Sparkles } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Post {
  id: string
  date: string
  caption: string
  hashtags: string[]
  imageUrl?: string
  postType: string
  status: string
}

interface PostEditorProps {
  post: Post
  onClose: () => void
  onSave: () => void
}

export default function PostEditor({ post, onClose, onSave }: PostEditorProps) {
  const { toast } = useToast()
  const [caption, setCaption] = useState(post.caption)
  const [hashtags, setHashtags] = useState(post.hashtags.join(' '))
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch(`/api/posts/${post.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caption,
          hashtags: hashtags.split(' ').filter(Boolean),
        }),
      })

      if (!response.ok) throw new Error('Failed to save post')

      toast({
        title: "Success",
        description: "Post updated successfully",
      })

      onSave()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save post",
        variant: "destructive"
      })
    } finally {
      setSaving(false)
    }
  }

  const handleCopyAll = () => {
    const text = `${caption}\n\n${hashtags}`
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied!",
      description: "Caption and hashtags copied to clipboard",
    })
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {post.postType.replace(/_/g, ' ')} - {formatDate(new Date(post.date))}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Caption */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label htmlFor="caption">Caption</Label>
              <span className="text-sm text-gray-500">{caption.length} characters</span>
            </div>
            <Textarea
              id="caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={8}
              className="resize-none"
            />
          </div>

          {/* Hashtags */}
          <div>
            <Label htmlFor="hashtags">Hashtags</Label>
            <Input
              id="hashtags"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="#hashtag1 #hashtag2"
            />
            <p className="text-sm text-gray-500 mt-1">
              {hashtags.split(' ').filter(Boolean).length} hashtags
            </p>
          </div>

          {/* Preview */}
          <div className="border rounded-lg p-4 bg-gray-50">
            <h4 className="font-semibold mb-2">Preview</h4>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="whitespace-pre-wrap mb-2">{caption}</p>
              <p className="text-sm text-purple-600">{hashtags}</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCopyAll}>
            <Copy className="mr-2 h-4 w-4" />
            Copy All
          </Button>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
