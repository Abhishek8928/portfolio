import { Canvas } from "@react-three/fiber";
import "./index.css";
import { OrbitControls } from "@react-three/drei";
import Mesh from "./components/Mesh";
import Lenis from 'lenis'
import {
  Bloom,
  EffectComposer,
  ToneMapping,
} from "@react-three/postprocessing";

import GUI from "lil-gui";
import { useEffect, useRef, useState } from "react";
import HeroWrapper from "./components/HeroWrapper";
import StatsWrapper from "./components/StatsWrapper";
import ProjectWrapper from "./components/ProjectWrapper";
import ExperienceWrapper from "./components/ExperienceWrapper";
import ToolsWrapper from "./components/ToolsWrapper";
import ThoughtWrapper from "./components/ThoughtWrapper";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

const App = () => {
  const [bloomSettings, setBloomSettings] = useState({
    flat: true,
    mipmapBlur: true,
    intensity: 1.5,
    luminanceThreshold: 0.8,
    luminanceSmoothing: 0.1,
  });

  console.log(bloomSettings);

  const gui = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
  autoRaf: true,
});
    if (!gui.current) {
      gui.current = new GUI();

      gui.current.add(bloomSettings, "flat").onChange((v) => {
        setBloomSettings((prev) => ({ ...prev, flat: v }));
      });

      gui.current.add(bloomSettings, "mipmapBlur").onChange((v) => {
        setBloomSettings((prev) => ({ ...prev, mipmapBlur: v }));
      });

      gui.current.add(bloomSettings, "intensity", 0, 10, 0.1).onChange((v) => {
        setBloomSettings((prev) => ({ ...prev, intensity: v }));
      });

      gui.current
        .add(bloomSettings, "luminanceThreshold", 0, 1, 0.01)
        .onChange((v) => {
          setBloomSettings((prev) => ({ ...prev, luminanceThreshold: v }));
        });

      gui.current
        .add(bloomSettings, "luminanceSmoothing", 0, 1, 0.01)
        .onChange((v) => {
          setBloomSettings((prev) => ({ ...prev, luminanceSmoothing: v }));
        });
    }

    return () => {
      gui.current?.destroy();
      gui.current = null;
    };
  }, []);
// camera={{ fov: 75, near: 0.1, far: 1000, position: [0, 0, 0] }}
  return (
    <>
      {/* <Canvas  flat={bloomSettings.flat}>
        <OrbitControls />
        <ambientLight />

        <Mesh />

        <EffectComposer>
          <Bloom
            mipmapBlur={bloomSettings.mipmapBlur}
            intensity={bloomSettings.intensity}
            luminanceThreshold={bloomSettings.luminanceThreshold}
            luminanceSmoothing={bloomSettings.luminanceSmoothing}
          />
          <ToneMapping adaptive />
        </EffectComposer>
      </Canvas> */}

      

      <button className="floating-btn fixed bottom-[5%] right-[5%] py-2 px-4  bg-[#f46c38] rounded-lg text-white text-sm font-bold">
        Download Resume
      </button>

      
        <div className="section max-w-6xl px-4 md:px-10 mx-auto relative    min-h-screen ">

          

         <Navbar />
        
          <HeroWrapper />

          

          <ProjectWrapper  />

          <ExperienceWrapper/>

          <ToolsWrapper />

          <ThoughtWrapper  />


          <Footer  />

         
          
        </div>
      

      
      
    </>
  );
};

export default App;
