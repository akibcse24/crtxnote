// Abstract Cloudflare R2 / AWS S3 S3-compatible adapter
// Designed to store blobs like images, videos, files and possibly large YJS history states

export interface R2Config {
  endpoint: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
}

export class R2StorageAdapter {
  private config: R2Config;

  constructor(config: R2Config) {
    this.config = config;
    // this.s3 = new S3Client({
    //   region: 'auto',
    //   endpoint: config.endpoint,
    //   credentials: {
    //     accessKeyId: config.accessKeyId,
    //     secretAccessKey: config.secretAccessKey,
    //   },
    // });
    console.log('[Cloudflare R2] Initialized with config:', config);
  }

  async uploadBlob(key: string, _blob: Blob | Uint8Array, contentType: string): Promise<string> {
    console.log(`[Cloudflare R2] Uploading blob to ${this.config.bucketName}/${key} with type ${contentType}`);
    // await this.s3.send(new PutObjectCommand({
    //   Bucket: this.config.bucketName,
    //   Key: key,
    //   Body: blob,
    //   ContentType: contentType
    // }));
    return `${this.config.endpoint}/${this.config.bucketName}/${key}`;
  }

  async downloadBlob(key: string): Promise<Uint8Array | null> {
    console.log(`[Cloudflare R2] Downloading blob from ${this.config.bucketName}/${key}`);
    // const response = await this.s3.send(new GetObjectCommand({
    //   Bucket: this.config.bucketName,
    //   Key: key
    // }));
    // return response.Body?.transformToByteArray() || null;
    return new Uint8Array();
  }
}

// Singleton placeholder instance
export const storage = new R2StorageAdapter({
  endpoint: 'https://demo-id.r2.cloudflarestorage.com',
  accessKeyId: 'demo',
  secretAccessKey: 'demo',
  bucketName: 'affine-clone-storage'
});
