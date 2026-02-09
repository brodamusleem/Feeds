import React, { useState, useEffect } from 'react'
import api from '../api'

interface CommentSectionProps {
  postId: number
  user: any
}

export const CommentSection: React.FC<CommentSectionProps> = ({ postId, user }) => {
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState('')

 const fetchComments = async () => {
  try {
    const { data } = await api.get(`/comments/${postId}`)
    console.log("Raw Comment Data from Backend:", data)
  setComments(Array.isArray(data) ? data : data.comments)
    if (Array.isArray(data)) {
      setComments(data);
    } else if (data.comments && Array.isArray(data.comments)) {
      setComments(data.comments)
    } else {
      console.error("Received data is not an array:", data)
      setComments([])
    }
  } catch (error) {
    console.error("Error fetching comments:", error)
    setComments([])
  }
};
  useEffect(() => { fetchComments(); }, [postId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return
    
    await api.post(`/comments/${postId}`, { content: newComment })
    setNewComment('')
    fetchComments()
  };

  return (
    <div className="mt-6 pt-6 border-t border-violet-50">
      <h4 className="text-sm font-bold text-gray-900 mb-4">Comments ({comments.length})</h4>
      

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input 
          type="text" 
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a comment..." 
          className="flex-1 bg-violet-50 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-200"
        />
        <button className="bg-violet-600 text-white px-4 py-2 rounded-xl text-sm font-bold">Post</button>
      </form>

     
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center text-[10px] font-bold text-violet-600 uppercase">
              {comment.user?.name[0]}
            </div>
            <div className="bg-gray-50 p-3 rounded-2xl flex-1">
              <p className="text-xs font-bold text-gray-900 mb-1">{comment.user?.name}</p>
              <p className="text-sm text-gray-600">{comment.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};