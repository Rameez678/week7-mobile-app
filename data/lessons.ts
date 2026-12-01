// Static data shown in the app — the Week 7 lessons themselves.
export type Lesson = {
  id: string;
  module: 'Adaptive UI' | 'Navigation' | 'State Management';
  title: string;
  duration: string;
  summary: string;
};

export const LESSONS: Lesson[] = [
  {
    id: 'setup',
    module: 'Adaptive UI',
    title: 'React Native Project Setup',
    duration: '15:14',
    summary:
      'Create an Expo project, understand the folder structure, and run the app on a device, emulator, or the web.',
  },
  {
    id: 'dimensions',
    module: 'Adaptive UI',
    title: 'Dynamic Widths With Dimensions API',
    duration: '19:06',
    summary:
      'Read the screen width/height with Dimensions.get() and listen for changes so layouts adapt to phones, tablets and rotation.',
  },
  {
    id: 'platform',
    module: 'Adaptive UI',
    title: 'Managing UI With Platform API',
    duration: '16:30',
    summary:
      'Use Platform.OS and Platform.select() to give iOS, Android and web their own styles and behaviour.',
  },
  {
    id: 'nav-setup',
    module: 'Navigation',
    title: 'Setting Up React Navigation',
    duration: '14:02',
    summary: 'Install React Navigation, wrap the app in a navigator, and register your first screens.',
  },
  {
    id: 'nav-params',
    module: 'Navigation',
    title: 'Navigating And Passing Data To Screens',
    duration: '17:44',
    summary: 'Push screens onto a stack and pass route params (like an id and title) to the next screen.',
  },
  {
    id: 'drawer',
    module: 'Navigation',
    title: 'Drawer Navigation And Nesting',
    duration: '17:48',
    summary: 'Add a side drawer and nest a stack navigator inside it for a smooth, layered app flow.',
  },
  {
    id: 'context',
    module: 'State Management',
    title: 'Context API And Storing Variables',
    duration: '15:22',
    summary: 'Share values such as the logged-in user across the whole app without prop drilling.',
  },
  {
    id: 'usestate',
    module: 'State Management',
    title: 'State Management And useState Hook',
    duration: '13:52',
    summary: 'Hold local component state such as form inputs, errors and toggles with useState.',
  },
  {
    id: 'redux',
    module: 'State Management',
    title: 'Global State Management With Redux',
    duration: '25:47',
    summary: 'Use Redux Toolkit slices, a store, useSelector and useDispatch for predictable global state.',
  },
];

export function getLesson(id?: string) {
  return LESSONS.find((l) => l.id === id);
}

export const MODULE_COLORS: Record<Lesson['module'], string> = {
  'Adaptive UI': '#38bdf8',
  Navigation: '#a78bfa',
  'State Management': '#34d399',
};
