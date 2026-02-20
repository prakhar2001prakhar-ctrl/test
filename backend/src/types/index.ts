export interface Folder {
  id: number;
  name: string;
  created_at: Date;
}

export interface Document {
  id: number;
  name: string;
  file_type: string;
  file_size: number;
  created_at: Date;
}

export interface CreateFolderRequest {
  name: string;
}

export interface CreateDocumentRequest {
  name: string;
  file_type: string;
  file_size: number;
}

export interface SearchResult {
  folders: Folder[];
  documents: Document[];
}
