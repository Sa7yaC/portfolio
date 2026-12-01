import React from 'react';
import { Profile } from './components/Profile';
import { TechStack } from './components/TechStack';
import { Experience } from './components/Experience';
import { GitHubHeatmap } from './components/GitHubHeatmap';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Hobbies } from './components/Hobbies';
import { Separator } from './components/Separator';
import { Footer } from './components/Footer';
import { FloatingDock } from './components/FloatingDock';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-primary selection:bg-red-100 selection:text-highlight pb-12">
      <main className="max-w-[680px] mx-auto px-5 sm:px-8 py-10 sm:py-16 transition-all">
        <Profile />

        <Separator />

        <TechStack />

        <Separator />

        <Experience />

        <Separator />
        
        <Projects />

        <Separator />

        <GitHubHeatmap />

        <Separator />

        <Education />

        <Separator />

        <Hobbies />

        <Separator dashed />

        <Footer />
      </main>

      <FloatingDock />
    </div>
  );
};

export default App;
