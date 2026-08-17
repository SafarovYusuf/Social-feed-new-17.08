import Avatar from "./Avatar.jsx";

function timeAgo(dateStr) {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const hours = Math.round(diffMs / 3600000);
  if (hours < 1) return "hozirgina";
  if (hours < 24) return `${hours} soat oldin`;
  return `${Math.round(hours / 24)} kun oldin`;
}

export default function CommentItem({ comment, currentUserId, onDelete }) {
  const isOwner = comment.author?._id === currentUserId;

  return (
    <div className="flex gap-3 py-4 border-b border-line last:border-b-0">
      <Avatar
        src={comment.author?.avatar}
        name={comment.author?.name}
        size={36}
      />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="font-medium text-sm">
            {comment.author?.name}{" "}
            <span className="text-muted font-normal">
              · {timeAgo(comment.createdAt)}
            </span>
          </p>
          {isOwner && (
            <button
              onClick={() => onDelete(comment._id)}
              className="text-muted hover:text-red-500 text-sm"
              aria-label="Izohni o'chirish"
            >
              🗑
            </button>
          )}
        </div>
        <p className="text-ink/90 mt-1">{comment.content}</p>
      </div>
    </div>
  );
}
