import { type DragEvent, type KeyboardEvent, type RefObject, type ChangeEvent } from "react";
import { type FieldErrors, type UseFormHandleSubmit, type UseFormRegister } from 'react-hook-form'

import {
  Save,
  RotateCcw,
} from "lucide-react";
import type { Post } from "../../interfaces/post.interface";
import { CustomTitlePost } from "./CustomTitlePost";
import { CustomContentPost } from "./CustomContentPost";
import { CustomTagsPost } from "./CustomTagsPost";
import type { Tag } from "../../interfaces/tag.interface";
import { CustomDragAndDrop } from "./CustomDragAndDrop";

interface CreatePostPageProps {
    errors: FieldErrors<Post>
    post: Post | undefined
    isPending: boolean
    tagInputRef: RefObject<HTMLInputElement | null>
    tagsWatched: Tag[]
    attachments: File | null
    isDragging: boolean
    fileInputRef: RefObject<HTMLInputElement | null>
    existingImageUrl?: string | null
    onSubmit: (postLike: Partial<Post>) => Promise<void>
    handleSubmit: UseFormHandleSubmit<Post, Post>
    register: UseFormRegister<Post>
    handleTagKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void
    removeTag: (tag: string) => void
    handleDrop: (e: DragEvent<HTMLDivElement>) => void
    handleDragOver: (e: DragEvent<HTMLDivElement>) => void
    handleDragLeave: (e: DragEvent<HTMLDivElement>) => void
    handleFileSelect: (e: ChangeEvent<HTMLInputElement, Element>) => null | undefined
    formatFileSize: (bytes: number) => string
    removeAttachment: () => void
    handleCancel: () => void
    removeExistingImage: () => void
}

// export const CreateUpdatePostForm = ({ onCancel, onSubmit, post, isPending }: CreatePostPageProps) => {
export const CreateUpdatePostForm = ({
    errors,
    post,
    isPending,
    tagInputRef,
    tagsWatched,
    attachments,
    isDragging,
    fileInputRef,
    existingImageUrl,
    onSubmit,
    handleSubmit,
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
}: CreatePostPageProps) => {

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="space-y-7 p-6 sm:p-8">
                    {/* Title */}
                    <CustomTitlePost key = {post?.id_post} register = {register} errors = {errors}/>

                    {/* Content */}
                    <CustomContentPost
                    key = {post?.id_post}
                    register = {register}
                    errors = {errors}
                    post = {post} />

                    {/* Tags */}
                    <CustomTagsPost
                    handleTagKeyDown = {handleTagKeyDown}
                    tagInputRef = {tagInputRef}
                    tags = {tagsWatched || post?.tags || []}
                    removeTag = {removeTag}/>
    
                    {/* Attachments drag & drop */}
                    <CustomDragAndDrop
                        attachments={attachments}
                        fileInputRef={fileInputRef}
                        formatFileSize={formatFileSize}
                        handleDragLeave={handleDragLeave}
                        handleDragOver={handleDragOver}
                        handleDrop={handleDrop}
                        handleFileSelect={handleFileSelect}
                        isDragging={isDragging}
                        removeAttachment={removeAttachment}
                        removeExistingImage={removeExistingImage}
                        existingImageUrl={existingImageUrl}
                    />
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:px-8">
                    <button
                    type="button"
                    onClick={handleCancel}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 active:bg-slate-300"
                    >
                        <RotateCcw className="h-4 w-4" />
                        Cancelar
                        </button>
                    <button
                    type="submit"
                    disabled = {isPending}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 active:bg-blue-800"
                    >
                        <Save className="h-4 w-4" />
                        Agregar
                    </button>
                </div>
            </div>
        </form>
    )
}
