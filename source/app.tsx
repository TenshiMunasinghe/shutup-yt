import React from 'react';
import {Text, useInput} from 'ink';
import {TextInput} from '@inkjs/ui';
import {
	QueryClient,
	QueryClientProvider,
	useMutation,
} from '@tanstack/react-query';
import VideoList from './VideoList.js';

const PAGES = ['search', 'result'] as const;
type Pages = (typeof PAGES)[number];
const queryClient = new QueryClient();

const onsubmit = async (value: string) => {
	const res = await fetch(
		`https://www.googleapis.com/youtube/v3/search?key=${process.env['YOUTUBE_API_KEY']}&part=snippet&q=${value}&type=video`,
		{
			method: 'GET',
		},
	);
	return res.json();
};

export default function App() {
	const [page, setPage] = React.useState<Pages>('search');

	useInput((_, key) => {
		if (key.leftArrow) {
			setPage('search');
		}
	});

	const {data, isPending} = useMutation({
		mutationFn: onsubmit,
		onSuccess: data => {
			console.log(data);
			setPage('result');
		},
	});

	return (
		<QueryClientProvider client={queryClient}>
			{page === 'search' && (
				<Text>
					search! <TextInput onSubmit={onsubmit} />
				</Text>
			)}
			{page === 'result' && <VideoList />}
		</QueryClientProvider>
	);
}
