// Authored display order is shared by Work and the Main preview.
export const covers = [
  'for-me',
  'pop-ing',
  'pocket',
  'no-fixed-form',
  'sky-garden',
  'uniqlo',
] as const;
export const coverUrl = (name:string) => '/assets/projects/work-covers/'+name+'.webp';
