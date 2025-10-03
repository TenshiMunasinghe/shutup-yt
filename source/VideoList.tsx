import React from 'react';
import {YT} from './types.js';
import {Select} from '@inkjs/ui';
import fs from 'node:fs/promises';
import {Innertube} from 'youtubei.js';

const innertube = await Innertube.create(/* options */);

interface Props {
	data: YT;
}

async function downLoadVideo(url: string, title: string) {
	const buffer = await dl.getFastVideoBuffer(url);
	const dataView = new Uint8Array(buffer);
	const filePath = `~/Documents/yt-dl/${title}/video.mp4`;
	await fs.writeFile(filePath, dataView);
}

export default function VideoList({data}: Props) {
	const items = data.items ?? [];
	const options = items.map(item => ({
		label: item.snippet.title,
		value: item.id.videoId,
	}));
	function onChange(id: string) {
		const title = options.find(opt => opt.value == id);
		console.log(title);
	}
	return (
		<Select options={options} visibleOptionCount={24} onChange={onChange} />
	);
}
