import { useState } from "react";
import type { Post } from "../../interfaces/post.interface";
import { useNavigate } from "react-router";
import { BookOpen, Feather, Lightbulb, PenLine } from "lucide-react";

const TRUNCATE_LENGTH = 180;
const COVER_STYLES = [
  { bg: 'from-sky-500 to-cyan-400', Icon: BookOpen },
  { bg: 'from-emerald-500 to-teal-400', Icon: PenLine },
  { bg: 'from-amber-500 to-orange-400', Icon: Lightbulb },
  { bg: 'from-rose-500 to-pink-400', Icon: Feather },
];

function coverStyle(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 997;
  }
  return COVER_STYLES[hash % COVER_STYLES.length];
}

export const PostCard = ({ post }: { post: Post }) => {

  const [expanded, setExpanded] = useState(false);
  const isLong = post.content.length > TRUNCATE_LENGTH;

  const { bg, Icon } = coverStyle(post.id_post);
  const navegate = useNavigate()

  const handleClic = () => {
    navegate(`/post/${post.id_post}`)
  }

  return (
    <article 
    className = "flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-200">
      <div
      className={`relative flex h-40 shrink-0 items-center justify-center overflow-hidden bg-linear-to-br ${bg}`}
      onClick={handleClic}>
        {
          post.image_url ? (
            <img
              src={post.image_url}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className={`relative flex h-40 shrink-0 items-center justify-center bg-linear-to-br ${bg}`}>
              <Icon className="h-12 w-12 text-white/90" strokeWidth={1.5}/>
            </div>
          )
        }
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-2">
          <a className="cursor-pointer">{post.title}</a>
        </h3>
        <p className={`text-sm text-slate-600 leading-relaxed flex-1 ${expanded ? '' : 'line-clamp-3'}`}>
          {post.content}
        </p>
        {isLong && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExpanded((prev) => !prev);
            }}
            className="mt-3 self-start text-sm font-semibold text-sky-600 hover:text-sky-700 underline-offset-4 hover:underline transition-colors"
          >
            {expanded ? 'Ver menos' : 'Ver más'}
          </button>
        )}
      </div>
    </article>
  );
}