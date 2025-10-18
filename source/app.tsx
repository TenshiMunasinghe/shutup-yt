import React from 'react';
import {Text, useInput} from 'ink';
import {TextInput} from '@inkjs/ui';
import {useMutation} from '@tanstack/react-query';
import VideoList from './VideoList.js';
import {Innertube} from 'youtubei.js';

const PAGES = ['search', 'result'] as const;
type Pages = (typeof PAGES)[number];

const innertube = await Innertube.create(/* options */);

const onsubmit = async (value: string) => {
	const res = await innertube.search(value);
	return res;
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
