import { Navigate, useNavigate} from "react-router";
import { CustomHeaderCreatePost } from "../../components/CustomHeaderCreatePost";
import { CreateUpdatePostForm } from "../../components/CreateUpdatePostForm";
import type { Post } from "../../../interfaces/post.interface";
import { toast, Toaster } from "sonner";
import { CustomFooter } from "../../../components/custom/CustomFooter";
import { CustomHeader } from "../../../components/custom/CustomHeader";
import { useCreateUpdatePostForm } from "../../hooks/useCreateUpdatePostForm";

export const CreatePost = () => {
  
  const{
    id_post,
    createUpdateQuery,
    post,
    isError,
    isPending,
    errors,
    tagInputRef,
    tagsWatched,
    attachments,
    isDragging,
    fileInputRef,
    existingImageUrl,
    handleSubmit: handleSubmitForm,
    register,
    handleTagKeyDown,
    removeTag,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleFileSelect,
    formatFileSize,
    removeAttachment,
    handleCancel,
    removeExistingImage
  } = useCreateUpdatePostForm()

  const navigate = useNavigate()

  const handleSubmit = async (postLike: Partial<Post>) => {
    await createUpdateQuery.mutateAsync(postLike, {
      onSuccess: (data) => {
        toast.success('Post actualizado correctamente', {
          position: 'top-right'
        })
        navigate(`/post/${data.id_post}`)
      },
      onError: (error) => {
        console.error(error)
        toast.error('Error al actualizar el producto')
      }
    })
  }

  if (isError) return (<Navigate to='/' />);

  return (
    <>
      <Toaster theme='dark'/>
      <CustomHeader />
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <CustomHeaderCreatePost id_post={id_post} />
          <CreateUpdatePostForm
            errors = {errors}
            post = {post}
            onSubmit = {handleSubmit}
            isPending = {isPending}
            tagInputRef = {tagInputRef}
            tagsWatched = {tagsWatched}
            attachments = {attachments}
            isDragging = {isDragging}
            fileInputRef = {fileInputRef}
            handleSubmit = {handleSubmitForm}
            register = {register}
            handleTagKeyDown = {handleTagKeyDown}
            removeTag = {removeTag}
            handleDrop = {handleDrop}
            handleDragOver = {handleDragOver}
            handleDragLeave = {handleDragLeave}
            handleFileSelect = {handleFileSelect}
            formatFileSize = {formatFileSize}
            removeAttachment = {removeAttachment}
            handleCancel = {handleCancel}
            existingImageUrl={existingImageUrl}
            removeExistingImage={removeExistingImage}
          />
        </div>
      </div>
      <CustomFooter />
    </>
  );
}