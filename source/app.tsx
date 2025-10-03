import React from 'react';
import {Text, useInput} from 'ink';
import {TextInput} from '@inkjs/ui';
import {useMutation} from '@tanstack/react-query';
import VideoList from './VideoList.js';
import {YT} from './types.js';

const PAGES = ['search', 'result'] as const;
type Pages = (typeof PAGES)[number];

const onsubmit = async (value: string) => {
	const res = await fetch(
		`https://www.googleapis.com/youtube/v3/search?key=${process.env['YOUTUBE_API_KEY']}&part=snippet&q=${value}&type=video&maxResults=24`,
		{
			method: 'GET',
		},
	);
	const json = await res.json();
	return json as YT;
};

export default function App() {
	const [page, setPage] = React.useState<Pages>('search');

	useInput((_, key) => {
		if (key.leftArrow) {
			setPage('search');
		}
	});

	const {data, isPending, mutate} = useMutation({
		mutationFn: onsubmit,
		onSuccess: data => {
			// console.log(data);
			setPage('result');
		},
	});

	return (
		<>
			{page === 'search' && (
				<Text>
					search! <TextInput onSubmit={value => mutate(value)} />
				</Text>
			)}
			{page === 'result' && data && <VideoList data={data} />}
		</>
	);
}
