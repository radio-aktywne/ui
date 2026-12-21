import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Image, Text, Tooltip } from "@mantine/core";
import { useCallback, useEffect, useState } from "react";
import { TbBroadcast } from "react-icons/tb";

import { constants, Player } from "../../src";

const meta = {
  argTypes: {
    color: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
  },
  component: Player,
  parameters: {
    controls: {
      include: ["color"],
    },
  },
  render: function Render(input) {
    const [muted, setMuted] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(101);
    const [seeking, setSeeking] = useState<number>();
    const [volume, setVolume] = useState(70);

    const duration = 252;

    const format = useCallback(
      (seconds: number) =>
        `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`,
      [],
    );

    const handleMute = useCallback(() => {
      setMuted((value) => !value);
    }, []);

    const handleSeek = useCallback((value: number) => {
      setProgress(value);
      setSeeking(undefined);
    }, []);

    const handleToggle = useCallback(() => {
      setPlaying((value) => !value);
    }, []);

    const handleVolumeChange = useCallback((value: number) => {
      setMuted(value === 0);
      setVolume(value);
    }, []);

    useEffect(() => {
      if (!playing) return;

      const interval = setInterval(() => {
        setProgress((value) => Math.min(value + 1, duration));
      }, 1000);

      return () => clearInterval(interval);
    }, [playing]);

    return (
      <Player {...input} w="100%">
        <Player.Progress
          label={format}
          max={duration}
          onChange={setSeeking}
          onChangeEnd={handleSeek}
          rate={playing ? 1 : 0}
          thumbLabel="Progress"
          value={seeking ?? progress}
        />
        <Player.Toggle
          aria-label={playing ? "Pause" : "Play"}
          onClick={handleToggle}
          playing={playing}
        />
        <Player.Cover>
          <Image alt="" src="https://picsum.photos/1200/800" />
        </Player.Cover>
        <Player.Kicker>
          <Text truncate="end" variant="meta">
            Label
          </Text>
        </Player.Kicker>
        <Player.Title>The quick brown fox jumps over the lazy dog</Player.Title>
        <Player.Time>{`${format(seeking ?? progress)} / ${format(duration)}`}</Player.Time>
        <Tooltip label={muted ? "Unmute" : "Mute"}>
          <Player.Mute
            aria-label={muted ? "Unmute" : "Mute"}
            muted={muted}
            onClick={handleMute}
          />
        </Tooltip>
        <Player.Volume
          onChange={handleVolumeChange}
          thumbLabel="Volume"
          value={muted ? 0 : volume}
        />
        <Tooltip label="Label">
          <Player.Indicator>
            <TbBroadcast />
          </Player.Indicator>
        </Tooltip>
      </Player>
    );
  },
} satisfies Meta<typeof Player>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

export const Loading = {
  render: function Render(input) {
    const [muted, setMuted] = useState(false);
    const [volume, setVolume] = useState(70);

    const handleMute = useCallback(() => {
      setMuted((value) => !value);
    }, []);

    const handleVolumeChange = useCallback((value: number) => {
      setMuted(value === 0);
      setVolume(value);
    }, []);

    return (
      <Player {...input} w="100%">
        <Player.Toggle aria-label="Play" loading={true} />
        <Player.Kicker>
          <Text truncate="end" variant="meta">
            Label
          </Text>
        </Player.Kicker>
        <Player.Title>Title</Player.Title>
        <Tooltip label={muted ? "Unmute" : "Mute"}>
          <Player.Mute
            aria-label={muted ? "Unmute" : "Mute"}
            muted={muted}
            onClick={handleMute}
          />
        </Tooltip>
        <Player.Volume
          onChange={handleVolumeChange}
          thumbLabel="Volume"
          value={muted ? 0 : volume}
        />
        <Tooltip label="Label">
          <Player.Indicator disabled={true}>
            <TbBroadcast />
          </Player.Indicator>
        </Tooltip>
      </Player>
    );
  },
} satisfies Story;
