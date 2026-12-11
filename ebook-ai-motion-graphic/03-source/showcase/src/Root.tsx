import {Composition} from 'remotion';
import {Kinetic} from './Kinetic';
import {Infographic} from './Infographic';
import {EduIcons} from './EduIcons';
import {Process} from './Process';
import {MotionTerm, Term} from './MotionTerm';
import {FrogStory} from './Frog';
import {Dhamma} from './Dhamma';

const TERMS: Term[] = ['spring', 'fade', 'slide', 'typewriter', 'stagger'];

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Kinetic" component={Kinetic} width={1080} height={1920} fps={30} durationInFrames={255} />
    <Composition id="Infographic" component={Infographic} width={1080} height={1080} fps={30} durationInFrames={210} />
    <Composition id="EduIcons" component={EduIcons} width={1080} height={1920} fps={30} durationInFrames={240} />
    <Composition id="Process" component={Process} width={1920} height={1080} fps={30} durationInFrames={240} />
    <Composition id="FrogStory" component={FrogStory} width={1080} height={1920} fps={30} durationInFrames={396} />
    <Composition id="Dhamma" component={Dhamma} width={1080} height={1920} fps={30} durationInFrames={270} />
    {TERMS.map((t) => (
      <Composition key={t} id={`Term-${t}`} component={MotionTerm} defaultProps={{term: t}} width={640} height={360} fps={30} durationInFrames={60} />
    ))}
  </>
);
