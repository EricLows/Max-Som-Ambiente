import { useState, useEffect } from 'react';
import './soundBeats.css';

type SoundBeatProps = {
    barWidth: number, 
    barHeigh: number, 
    maxBars: number, 
    minBars: number, 
    speed: number, 
    borderRadius: number
};

function SoundBeat({ barWidth, barHeigh, maxBars, minBars, speed, borderRadius }: SoundBeatProps) {
    const [volume, setVolume] = useState(Math.floor(Math.random() * 100) + 1);
    const [ceil, setCeil] = useState(0);

    useEffect(
        () => {
        const timer = setInterval(function(){

            if (ceil > 0) {
                setVolume(volume + Math.ceil(4 * speed));
                if (volume >= ceil)
                    setCeil(0);
            } else {
                if (volume > 0) {
                    setVolume(volume - Math.ceil(2 * speed));
                } else {
                    setCeil(Math.floor(Math.random() * 100) + 1);
                }
            }
        }, 5);

        return () => {
            clearTimeout(timer);
        };
        },
        [ceil, volume, speed]
    );

    return (
        <div>
        {
            function() {

                let bars = [];
                for (let i = maxBars; i > minBars; i--){
                    const showColor = Math.round(((i - minBars) / (maxBars - minBars)) * 100.0) <= volume;
                    bars.push(<div style={{
                        'width': `${barWidth}px`,
                        'height': `${barHeigh}px`,
                        'backgroundColor': `${showColor ? "rgba(15, 170, 80, 0.1)" : "transparent"}`,
                        'margin': "1px",
                        'borderRadius': `${borderRadius}px`,
                    }}/>)
                }
                for (let i = minBars; i >= 0 ; i--){
                    bars.push(<div style={{
                        'width': `${barWidth}px`,
                        'height': `${barHeigh}px`,
                        'backgroundColor': "rgba(15, 170, 80, 0.1)",
                        'margin': "1px",
                        'borderRadius': `${borderRadius}px`,
                    }}/>)
                }

                return bars
            }()
        }
        </div>
    );
}

function getWindowSize() {
  const {innerHeight, innerWidth} = window;
  return {innerHeight, innerWidth};
}

function SoundBeats({barWidth = 40, barHeigh = 10, maxBars = 20, minBars = 3, speed = 0.5}) {
    const [windowSize, setWindowSize] = useState(getWindowSize());

    useEffect(() => {
        function handleWindowResize() {
            const {innerHeight, innerWidth} = window;
            setWindowSize({innerHeight, innerWidth});
        }

        window.addEventListener('resize', handleWindowResize);

        return () => {
            window.removeEventListener('resize', handleWindowResize);
        };
  }, []);

  return (
    <div className="soundBeatsRow">
        {
            function() {
                let soundBeat = []
                for (let i = 0; i < windowSize.innerWidth; i += (barWidth + 2)){
                    soundBeat.push(<SoundBeat barWidth={barWidth} barHeigh={barHeigh} maxBars={maxBars} minBars={minBars} speed={speed} borderRadius={2}/>)
                }

                return soundBeat
            }()
        }
    </div>
  );
}

export default SoundBeats;