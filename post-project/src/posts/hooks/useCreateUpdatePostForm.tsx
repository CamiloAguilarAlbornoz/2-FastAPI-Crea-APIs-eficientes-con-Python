import { useRef, useState, type KeyboardEvent, type ChangeEvent, type DragEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { Tag } from "../../interfaces/tag.interface";
import { useParams } from "react-router";
import { usePost } from "./usePost";

export const useCreateUpdatePostForm = () => {

    const [tags, setTags] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState("");

    const [attachments, setAttachments] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const tagInputRef = useRef<HTMLInputElement>(null);

    const{id_post} = useParams()
    const{createUpdateQuery, getQuery} = usePost()
    const{data: post} = getQuery
    const{isError, isPending} = createUpdateQuery

    const{
        handleSubmit,
        register,
        formState: {errors},
        getValues, // Permite obtener los valores del formulario
        setValue, // Permite asignar valores al formulario
        control
    } = useForm({
        defaultValues: post
    })

    const tagsWatched = useWatch({
        control,
        name: 'tags'
    }) ?? [] // PERMITE ACTUALIZAR UN LISTADO APENAS TENGA UN CAMBIO

    const removeAttachment = () => {
        setAttachments(null);
    }

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files
        if (!files) return;
        addFiles(files[0]);
    }

    const addFiles = (file: File) => {
        setAttachments(file);
        setValue('file', file)
    }
    
    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    }

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    }

    const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files) return null;
        addFiles(files[0]);
        e.target.value = "";
    }

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    const addTag = () => {
        if (tagInputRef.current === undefined || tagInputRef.current === null) return;
        const newTagName = tagInputRef.current.value || ''
        const newTag: Tag = {name_tag: newTagName.trim()}
        if ((newTag.name_tag.trim() && !tagsWatched.some(tag => tag.name_tag === newTagName))) {
            const tagSet = new Set(getValues('tags'))
            tagSet.add(newTag)
            setValue('tags', Array.from(tagSet))
        }
        tagInputRef.current.value = ''
    }

    const removeTag = (tag: string) => {
        setTags((prev) => prev.filter((t) => t !== tag));
    };

    const handleTagKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addTag();
        }
        else if (e.key === "Backspace" && tagInput === "" && tags.length > 0) {
            removeTag(tags[tags.length - 1]);
        }
    };

    const handleCancel = () => {
        setTags([]);
        setTagInput("");
        // onCancel?.();
    };

    return {
        errors,
        tagInputRef,
        tagsWatched,
        attachments,
        isDragging,
        fileInputRef,
        id_post,
        createUpdateQuery,
        post,
        isError,
        isPending,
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
    }
}
