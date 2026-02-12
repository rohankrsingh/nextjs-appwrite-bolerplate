import conf from './config';
import { Client, Databases, Storage, Query, ID, Models } from 'appwrite';

export class AppwriteService {
    client = new Client();
    databases;
    storage;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }

    // ==================== Database Operations ====================

    /**
     * Create a new document in a collection
     */
    async createDocument(
        databaseId: string,
        collectionId: string,
        data: object,
        permissions?: string[]
    ) {
        try {
            return await this.databases.createDocument(
                databaseId,
                collectionId,
                ID.unique(),
                data,
                permissions
            );
        } catch (error) {
            console.log('AppwriteService :: createDocument :: error', error);
            throw error;
        }
    }

    /**
     * Get a document by ID
     */
    async getDocument(
        databaseId: string,
        collectionId: string,
        documentId: string
    ) {
        try {
            return await this.databases.getDocument(
                databaseId,
                collectionId,
                documentId
            );
        } catch (error) {
            console.log('AppwriteService :: getDocument :: error', error);
            throw error;
        }
    }

    /**
     * List documents with optional queries
     */
    async listDocuments(
        databaseId: string,
        collectionId: string,
        queries: string[] = []
    ) {
        try {
            return await this.databases.listDocuments(
                databaseId,
                collectionId,
                queries
            );
        } catch (error) {
            console.log('AppwriteService :: listDocuments :: error', error);
            throw error;
        }
    }

    /**
     * Update a document
     */
    async updateDocument(
        databaseId: string,
        collectionId: string,
        documentId: string,
        data: object,
        permissions?: string[]
    ) {
        try {
            return await this.databases.updateDocument(
                databaseId,
                collectionId,
                documentId,
                data,
                permissions
            );
        } catch (error) {
            console.log('AppwriteService :: updateDocument :: error', error);
            throw error;
        }
    }

    /**
     * Delete a document
     */
    async deleteDocument(
        databaseId: string,
        collectionId: string,
        documentId: string
    ) {
        try {
            return await this.databases.deleteDocument(
                databaseId,
                collectionId,
                documentId
            );
        } catch (error) {
            console.log('AppwriteService :: deleteDocument :: error', error);
            throw error;
        }
    }

    // ==================== User Profile Operations ====================

    /**
     * Create user profile (example - customize based on your schema)
     */
    async createUserProfile(
        databaseId: string,
        collectionId: string,
        userId: string,
        name: string,
        email: string,
        createdAt?: string
    ) {
        try {
            return await this.createDocument(
                databaseId,
                collectionId,
                {
                    userId,
                    name,
                    email,
                    createdAt: createdAt || new Date().toISOString(),
                    avatar: '',
                    bio: '',
                }
            );
        } catch (error) {
            console.log('AppwriteService :: createUserProfile :: error', error);
            throw error;
        }
    }

    /**
     * Get user profile by user ID
     */
    async getUserProfile(
        databaseId: string,
        collectionId: string,
        userId: string
    ) {
        try {
            const response = await this.listDocuments(
                databaseId,
                collectionId,
                [Query.equal('userId', userId)]
            );
            return response.documents[0] || null;
        } catch (error) {
            console.log('AppwriteService :: getUserProfile :: error', error);
            throw error;
        }
    }

    /**
     * Update user profile
     */
    async updateUserProfile(
        databaseId: string,
        collectionId: string,
        documentId: string,
        data: object
    ) {
        try {
            return await this.updateDocument(
                databaseId,
                collectionId,
                documentId,
                data
            );
        } catch (error) {
            console.log('AppwriteService :: updateUserProfile :: error', error);
            throw error;
        }
    }

    // ==================== Storage Operations ====================

    /**
     * Upload a file
     */
    async uploadFile(
        bucketId: string,
        file: File,
        permissions?: string[]
    ) {
        try {
            return await this.storage.createFile(
                bucketId,
                ID.unique(),
                file,
                permissions
            );
        } catch (error) {
            console.log('AppwriteService :: uploadFile :: error', error);
            throw error;
        }
    }

    /**
     * Get file preview URL
     */
    getFilePreview(
        bucketId: string,
        fileId: string,
        width?: number,
        height?: number,
        gravity?: string,
        quality?: number
    ) {
        try {
            return this.storage.getFilePreview(
                bucketId,
                fileId,
                width,
                height,
                gravity,
                quality
            );
        } catch (error) {
            console.log('AppwriteService :: getFilePreview :: error', error);
            throw error;
        }
    }

    /**
     * Get file download URL
     */
    getFileDownload(bucketId: string, fileId: string) {
        try {
            return this.storage.getFileDownload(bucketId, fileId);
        } catch (error) {
            console.log('AppwriteService :: getFileDownload :: error', error);
            throw error;
        }
    }

    /**
     * Get file view URL
     */
    getFileView(bucketId: string, fileId: string) {
        try {
            return this.storage.getFileView(bucketId, fileId);
        } catch (error) {
            console.log('AppwriteService :: getFileView :: error', error);
            throw error;
        }
    }

    /**
     * Delete a file
     */
    async deleteFile(bucketId: string, fileId: string) {
        try {
            return await this.storage.deleteFile(bucketId, fileId);
        } catch (error) {
            console.log('AppwriteService :: deleteFile :: error', error);
            throw error;
        }
    }

    /**
     * List files in a bucket
     */
    async listFiles(bucketId: string, queries: string[] = []) {
        try {
            return await this.storage.listFiles(bucketId, queries);
        } catch (error) {
            console.log('AppwriteService :: listFiles :: error', error);
            throw error;
        }
    }

    // ==================== Query Helpers ====================

    /**
     * Build pagination query
     */
    static buildPaginationQuery(limit: number = 25, offset: number = 0) {
        return [Query.limit(limit), Query.offset(offset)];
    }

    /**
     * Build search query
     */
    static buildSearchQuery(attribute: string, searchTerm: string) {
        return [Query.search(attribute, searchTerm)];
    }

    /**
     * Build filter queries
     */
    static buildFilterQueries(filters: Record<string, any>) {
        const queries: string[] = [];

        Object.entries(filters).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                queries.push(Query.equal(key, value));
            } else if (typeof value === 'object' && value !== null) {
                // Handle range queries
                if (value.min !== undefined) {
                    queries.push(Query.greaterThanEqual(key, value.min));
                }
                if (value.max !== undefined) {
                    queries.push(Query.lessThanEqual(key, value.max));
                }
            } else {
                queries.push(Query.equal(key, value));
            }
        });

        return queries;
    }

    /**
     * Build order query
     */
    static buildOrderQuery(attribute: string, order: 'asc' | 'desc' = 'desc') {
        return order === 'asc'
            ? [Query.orderAsc(attribute)]
            : [Query.orderDesc(attribute)];
    }
}

const service = new AppwriteService();

export default service;

// Export Query helper for external use
export { Query };
