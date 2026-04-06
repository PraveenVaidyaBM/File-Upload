import type { ChangeEvent } from "react";

export type FileWithProgress = {
    id:string;
    file:File;
    progress:number;
    uploaded:boolean;
}

export type FileInputProps = {
    inputRef: React.RefObject<HTMLInputElement>;
    disabled:boolean;
    onFileSelect:(e:ChangeEvent<HTMLInputElement>) => void
}

export type ActionButtonsProps = {
  disabled: boolean;
  onUpload: () => void;
  onClear: () => void;
};

export type FileListProps = {
  files: FileWithProgress[];
  onRemove: (id: string) => void;
  uploading: boolean;
};

export type FileItemProps = {
  file: FileWithProgress;
  onRemove: (id: string) => void;
  uploading: boolean;
};

export type ProgressBarProps = {
  progress: number;
};