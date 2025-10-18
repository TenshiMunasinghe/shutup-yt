import React from 'react';
import {Select} from '@inkjs/ui';
import {Text} from 'ink';
import fs from 'node:fs/promises';
import {Innertube, YT} from 'youtubei.js';

const innertube = await Innertube.create(/* options */);

interface Props {
	data: YT.Search;
}

async function downLoadVideo(url: string, title: string) {
	innertube.download;
}

async function getComments(videoId: string) {
	const comments = await innertube.getComments(videoId);
	return parseComments(comments);
}

function parseComments(comments: YT.Comments) {
	const {contents} = comments;
	let resultString = '';

	for (const content of [contents[0]]) {
		if (!content) continue;
		const {comment, comment_replies_data} = content;
		if (!comment) continue;
		const text = comment.content?.text;
		const author = comment.author?.name ?? '';
		const publishedTime = comment.published_time ?? '';
		const isOwner = comment.author_is_channel_owner ?? false;
		const likeCount = comment.like_count ?? 0;
		const replyCount = comment.reply_count ?? 0;
		if (!text) continue;
		const ownerText = isOwner ? 'Owner' : 'User';
		const likeText = `Likes: ${likeCount}`;
		const replyText = `Replies: ${replyCount}`;
		const commentString = `[${publishedTime}] ${author}\n${text}\n(${likeText}, ${replyText})`;
		console.log(commentString);
		console.log(comment_replies_data);
	}
	return resultString;
}

export default function VideoList({data}: Props) {
	const items =
		data.results.filter(item => item.key('type').string() === 'Video') ?? [];
	const options = items.map(item => {
		const title = item.key('title').object() as {text: string};
		const author = item.key('author').object() as {name: string};
		const published = item.key('published').object() as {text: string};
		const viewCount = item.key('view_count').object() as {text: string};

		// Create tabular format with fixed widths
		const titleText = title.text.padEnd(60).substring(0, 60);
		const authorText = author.name.padEnd(25).substring(0, 25);
		const publishedText = published.text.padEnd(12).substring(0, 12);
		const viewCountText = viewCount.text.padEnd(15).substring(0, 15);

		return {
			label: `${titleText} | ${authorText} | ${publishedText} | ${viewCountText}`,
			value: item.key('video_id').string(),
		};
	});

	async function onChange(id: string) {
		const comments = await getComments(id);
	}
	return (
		<Select options={options} visibleOptionCount={24} onChange={onChange} />
	);
}
