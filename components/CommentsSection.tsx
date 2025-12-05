'use client'

import { useState } from 'react'
import { MessageSquare, Send, Paperclip, AtSign, MoreHorizontal, Edit2, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getCommentsByEntity, formatTimeAgo, type Comment } from '@/lib/comments-data'

interface CommentsSectionProps {
  entityType: 'fundament' | 'task' | 'meeting' | 'general'
  entityId: string
  projectId: string
  collapsed?: boolean
}

export function CommentsSection({ entityType, entityId, projectId, collapsed = true }: CommentsSectionProps) {
  const [isExpanded, setIsExpanded] = useState(!collapsed)
  const [newComment, setNewComment] = useState('')
  const [comments, setComments] = useState<Comment[]>(
    getCommentsByEntity(entityType, entityId, projectId)
  )
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return
    
    const comment: Comment = {
      id: `c${Date.now()}`,
      entityType,
      entityId,
      projectId,
      authorId: 'mitch',
      authorName: 'Mitch',
      content: newComment,
      createdAt: new Date(),
    }
    
    setComments([comment, ...comments])
    setNewComment('')
  }
  
  return (
    <div className="border-t border-slate-100 mt-6 pt-4">
      {/* Toggle Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors mb-4"
      >
        <MessageSquare className="h-4 w-4" />
        <span>{comments.length} Kommentar{comments.length !== 1 ? 'e' : ''}</span>
        <span className="text-xs">{isExpanded ? '▾' : '▸'}</span>
      </button>
      
      {isExpanded && (
        <div className="space-y-4">
          {/* New Comment Input */}
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-medium text-white">
              M
            </div>
            <div className="flex-1">
              <div className="relative">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Kommentar schreiben... (@Name für Erwähnung)"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm resize-none focus:border-[#F86A1B] focus:outline-none focus:ring-1 focus:ring-[#F86A1B] min-h-[80px]"
                  rows={2}
                />
                <div className="absolute bottom-2 right-2 flex items-center gap-1">
                  <button type="button" className="p-1.5 rounded hover:bg-slate-100 text-slate-400">
                    <AtSign className="h-4 w-4" />
                  </button>
                  <button type="button" className="p-1.5 rounded hover:bg-slate-100 text-slate-400">
                    <Paperclip className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex justify-end mt-2">
                <Button 
                  type="submit" 
                  size="sm" 
                  className="gap-1 bg-[#F86A1B] hover:bg-[#E85A0B]"
                  disabled={!newComment.trim()}
                >
                  <Send className="h-3.5 w-3.5" />
                  Senden
                </Button>
              </div>
            </div>
          </form>
          
          {/* Comments List */}
          <div className="space-y-4">
            {comments.map(comment => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
          
          {comments.length === 0 && (
            <p className="text-center text-sm text-slate-400 py-4">
              Noch keine Kommentare. Starte die Diskussion!
            </p>
          )}
        </div>
      )}
    </div>
  )
}

function CommentItem({ comment }: { comment: Comment }) {
  const [showActions, setShowActions] = useState(false)
  
  // Highlight @mentions
  const highlightMentions = (text: string) => {
    return text.replace(/@(\w+)/g, '<span class="text-[#F86A1B] font-medium">@$1</span>')
  }
  
  return (
    <div 
      className="flex gap-3 group"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-medium text-slate-600">
        {comment.authorName.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-900 text-sm">{comment.authorName}</span>
          <span className="text-xs text-slate-400">{formatTimeAgo(comment.createdAt)}</span>
          
          {/* Actions */}
          <div className={cn(
            "ml-auto flex items-center gap-1 transition-opacity",
            showActions ? "opacity-100" : "opacity-0"
          )}>
            <button className="p-1 rounded hover:bg-slate-100 text-slate-400">
              <Edit2 className="h-3.5 w-3.5" />
            </button>
            <button className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-500">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        
        <p 
          className="text-sm text-slate-600 mt-1"
          dangerouslySetInnerHTML={{ __html: highlightMentions(comment.content) }}
        />
        
        {/* Attachments */}
        {comment.attachments && comment.attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {comment.attachments.map((attachment, idx) => (
              <a
                key={idx}
                href={attachment.url}
                className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-100 text-xs text-slate-600 hover:bg-slate-200"
              >
                <Paperclip className="h-3 w-3" />
                {attachment.name}
              </a>
            ))}
          </div>
        )}
        
        {/* Reply button */}
        <button className="text-xs text-slate-400 hover:text-[#F86A1B] mt-2">
          Antworten
        </button>
      </div>
    </div>
  )
}

// Compact version for sidebar/overview
export function CommentsPreview({ 
  entityType, 
  entityId, 
  projectId,
  limit = 2 
}: CommentsSectionProps & { limit?: number }) {
  const comments = getCommentsByEntity(entityType, entityId, projectId).slice(0, limit)
  
  if (comments.length === 0) return null
  
  return (
    <div className="space-y-2">
      {comments.map(comment => (
        <div key={comment.id} className="flex gap-2 p-2 bg-slate-50 rounded-lg">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-medium text-slate-600">
            {comment.authorName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-slate-600 line-clamp-2">{comment.content}</p>
            <p className="text-xs text-slate-400 mt-0.5">
              {comment.authorName} • {formatTimeAgo(comment.createdAt)}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

