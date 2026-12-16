import type { Schema, Struct } from '@strapi/strapi';

export interface AuthorAuthor extends Struct.ComponentSchema {
  collectionName: 'components_author_authors';
  info: {
    displayName: 'Author';
  };
  attributes: {
    autherPosition: Schema.Attribute.String;
    authorProfile: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    biography: Schema.Attribute.Text;
    name: Schema.Attribute.String;
  };
}

export interface SeoSeo extends Struct.ComponentSchema {
  collectionName: 'components_seo_seos';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    keywords: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<'plugin::tagsinput.tags'>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'author.author': AuthorAuthor;
      'seo.seo': SeoSeo;
    }
  }
}
