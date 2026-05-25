export interface VideoMockData {
  id: string;
  videoUrl: string;
  authorName: string;
  description: string;
  likesCount: number;
}

export const MOCK_VIDEOS: VideoMockData[] = [
  {
    id: "vid-01",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    authorName: "w3school",
    description: "this is first video ",
    likesCount: 10
  },
  {
    id: "vid-02",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    authorName: "Hưng",
    description: "Đây là video mẫu thứ 2 ",
    likesCount: 8
  },

  {
    id: "vid-03",
    videoUrl: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    authorName: "Json",
    description: "Video 3 nè",
    likesCount: 9
  }
];