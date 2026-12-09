import {Composition} from 'remotion';
import {TextAnimation} from './TextAnimation';
import {VIDEO} from './brand';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TextAnimation"
      component={TextAnimation}
      durationInFrames={VIDEO.fps * VIDEO.seconds}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};
