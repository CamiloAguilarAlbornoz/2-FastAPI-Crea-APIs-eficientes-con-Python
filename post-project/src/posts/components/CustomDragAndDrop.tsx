import { Paperclip, Upload, X } from "lucide-react"
import { type DragEvent, type ChangeEvent, useMemo, useEffect } from 'react'

interface Props {
    // Properties
    attachments: File | null
    isDragging: boolean
    fileInputRef: React.RefObject<HTMLInputElement | null>
    existingImageUrl?: string | null

    // Methods
    handleDrop : (e: DragEvent<HTMLDivElement>) => void
    handleDragOver: (e: DragEvent<HTMLDivElement>) => void
    handleDragLeave: (e: DragEvent<HTMLDivElement>) => void
    handleFileSelect: (e: ChangeEvent<HTMLInputElement>) => void
    formatFileSize: (bytes: number) => string
    removeAttachment: () => void
    removeExistingImage: () => void
}

export const CustomDragAndDrop = ({
    attachments, isDragging, fileInputRef, existingImageUrl,
    handleDrop, handleDragOver, handleDragLeave, handleFileSelect, formatFileSize, removeAttachment, removeExistingImage
}: Props) => {

    const newPreviewUrl = useMemo(
        () => (attachments ? URL.createObjectURL(attachments) : null),
        [attachments]
    )

    useEffect(() => {
        return () => {
            if (newPreviewUrl) URL.revokeObjectURL(newPreviewUrl)
        }
    }, [newPreviewUrl])

    const showExisting = !!existingImageUrl && !attachments
    const existingName = existingImageUrl?.split("/").pop()?.split("?")[0]

    return (
        <>
            <div>
                <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <Paperclip className="h-4 w-4 text-blue-600" />
                    Archivos adjuntos
                </label>
                <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors ${
                    isDragging
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50"
                }`}
                >
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                />
                <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                    isDragging
                        ? "bg-blue-100 text-blue-600"
                        : "bg-slate-200 text-slate-500"
                    }`}
                >
                    <Upload className="h-5 w-5" />
                </div>
                    <p className="text-sm font-medium text-slate-700">
                        {isDragging
                        ? "Suelta los archivos aquí"
                        : "Arrastra y suelta archivos aquí"}
                    </p>
                    <p className="text-xs text-slate-400">
                        o haz clic para seleccionarlos desde tu equipo
                    </p>
                </div>
                    {showExisting && (
                        <div className="mt-2 flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2">
                            <img
                                src={existingImageUrl!}
                                alt="Imagen actual del post"
                                className="h-12 w-12 shrink-0 rounded object-cover"
                            />
                            <span className="min-w-0 flex-1 truncate text-xs text-slate-700">
                                {existingName}
                                <span className="ml-2 text-slate-400">Imagen actual</span>
                            </span>
                            <button
                                type="button"
                                onClick={removeExistingImage}
                                className="shrink-0 text-slate-400 transition-colors hover:text-red-600"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}
                    {attachments && (
                        <div className="mt-2 space-y-1.5">
                            <div
                                key={`${attachments.name}:${attachments.size}:${attachments.lastModified}`}
                                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2"
                            >
                                <span className="min-w-0 flex-1 truncate text-xs text-slate-700">
                                    {attachments.name}
                                    <span className="ml-2 text-slate-400">
                                        {formatFileSize(attachments.size)}
                                    </span>
                                </span>
                                <button
                                type="button"
                                onClick={removeAttachment}
                                className="shrink-0 text-slate-400 transition-colors hover:text-red-600"
                                >
                                <X className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    )}
            </div>
        </>
    )
}
