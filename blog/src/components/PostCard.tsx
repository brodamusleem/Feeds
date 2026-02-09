import { Bookmark, Heart, Trash2, Pencil } from "lucide-react";

interface Props {
  id: number;
  title: string;
  content: string;
  author: string;
  liked: boolean;
  bookmarked: boolean;
  onLike: (id: number) => void;
  onBookmark: (id: number) => void;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
}

export default function PostCard(props: Props) {
  return (
    <div className="bg-white rounded-xl border border-violet-100 shadow p-4">
      <div className="flex justify-between">
        <h2 className="text-xl font-bold text-violet-700">{props.title}</h2>

        <div className="flex gap-3">
          <Heart
            className={`cursor-pointer ${props.liked && "text-red-500"}`}
            onClick={() => props.onLike(props.id)}
          />
       
<Bookmark
  size={20}
  className={`cursor-pointer transition-all ${
    props.bookmarked 
      ? "fill-violet-600 text-violet-600"
      : "text-gray-400 hover:text-violet-400" 
  }`}
  onClick={() => props.onBookmark(props.id)}
/>
        </div>
      </div>

      <p className="mt-2 text-gray-700">{props.content}</p>
      <p className="text-sm text-gray-500 mt-2">By {props.author}</p>

      {props.onDelete && (
        <div className="flex gap-3 mt-3 text-violet-600">
          <Pencil onClick={() => props.onEdit?.(props.id)} />
          <Trash2 onClick={() => props.onDelete?.(props.id)} />
        </div>
      )}
    </div>
  );
}
