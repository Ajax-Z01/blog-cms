import type { Schema, Struct } from '@strapi/strapi';

export interface GeneralTextItem extends Struct.ComponentSchema {
  collectionName: 'components_general_text_items';
  info: {
    displayName: 'text-item';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface InfoContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_info_contact_infos';
  info: {
    displayName: 'contact-info';
  };
  attributes: {
    address: Schema.Attribute.String;
    emails: Schema.Attribute.Component<'general.text-item', true>;
    phones: Schema.Attribute.Component<'general.text-item', true>;
    socials: Schema.Attribute.Component<'social.social-link', true>;
  };
}

export interface InfoItemInfo extends Struct.ComponentSchema {
  collectionName: 'components_info_item_infos';
  info: {
    displayName: 'item-info';
  };
  attributes: {
    property: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface InfoTableInfo extends Struct.ComponentSchema {
  collectionName: 'components_info_table_infos';
  info: {
    displayName: 'table-info';
  };
  attributes: {
    Area: Schema.Attribute.String;
    Budget: Schema.Attribute.String;
    Client: Schema.Attribute.String;
    Date: Schema.Attribute.String;
    Location: Schema.Attribute.String;
    Type: Schema.Attribute.String;
  };
}

export interface SectionAboutSection extends Struct.ComponentSchema {
  collectionName: 'components_section_about_sections';
  info: {
    displayName: 'section';
  };
  attributes: {
    checklist: Schema.Attribute.Component<'general.text-item', true>;
    description: Schema.Attribute.Text;
    header: Schema.Attribute.String;
  };
}

export interface SocialSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_social_social_links';
  info: {
    displayName: 'social-link';
  };
  attributes: {
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'general.text-item': GeneralTextItem;
      'info.contact-info': InfoContactInfo;
      'info.item-info': InfoItemInfo;
      'info.table-info': InfoTableInfo;
      'section.about-section': SectionAboutSection;
      'social.social-link': SocialSocialLink;
    }
  }
}
