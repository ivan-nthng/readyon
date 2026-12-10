import { Icon, Tag, type TagProps } from '@hito-ds/react';

export type MetadataTagProps = Pick<TagProps, 'label' | 'leadingIcon' | 'lang' | 'dir'> & {
  trailingIcon?: TagProps['leadingIcon'];
};

export function MetadataTag({ label, leadingIcon, trailingIcon, lang, dir }: MetadataTagProps) {
  if (!label.trim()) return null;

  return (
    <span className="readyon-metadata-tag" lang={lang} dir={dir}>
      <Tag label={label} size="sm" leadingIcon={leadingIcon} className="readyon-metadata-tag-label" />
      {trailingIcon && <Icon name={trailingIcon} size="sm" aria-hidden="true" />}
    </span>
  );
}
