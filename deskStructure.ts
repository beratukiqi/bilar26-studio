import S from '@sanity/desk-tool/structure-builder';

export default () =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Example')
        .child(S.documentTypeList('example').title('Example')),
    ]);
