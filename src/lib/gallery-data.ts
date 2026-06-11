export type Photo = {
  id: string;
  src: string;
  title: string;
  category: string;
};

export type Video = {
  id: string;
  src: string;
  poster: string;
  title: string;
  category: string;
};

export async function fetchPhotos(): Promise<Photo[]> {
  await new Promise((r) => setTimeout(r, 350));

  return [
    {
      id: "p1",
      src: "/gallery/satya.png",
      title: "Helping Families In Need",
      category: "Families",
    },
    {
      id: "p2",
      src: "/gallery/Education-and-student-support.jpeg",
      title: "Education Support",
      category: "Education",
    },
    {
      id: "p3",
      src: "/gallery/Education-and-student-support-1.jpeg",
      title: "Student Assistance",
      category: "Education",
    },
    {
      id: "p4",
      src: "/gallery/Education-and-student-support-2.jpeg",
      title: "Scholarship Program",
      category: "Education",
    },
    {
      id: "p5",
      src: "/gallery/Animal.jpeg",
      title: "Animal Care",
      category: "Animals",
    },
    {
      id: "p6",
      src: "/gallery/Animal-2.jpeg",
      title: "Animal Feeding Drive",
      category: "Animals",
    },
    {
      id: "p7",
      src: "/gallery/Animal-and-bird-care-1.jpeg",
      title: "Animal & Bird Care",
      category: "Animals",
    },
    {
      id: "p8",
      src: "/gallery/bird-care.jpeg",
      title: "Bird Care Program",
      category: "Animals",
    },
    {
      id: "p9",
      src: "/gallery/bird-care-1.png",
      title: "Water Pots For Birds",
      category: "Animals",
    },
    {
      id: "p10",
      src: "/gallery/bird-care-2.png",
      title: "Bird Rescue Activity",
      category: "Animals",
    },
    {
      id: "p11",
      src: "/gallery/bird-care.png",
      title: "Bird Welfare Campaign",
      category: "Animals",
    },
    {
      id: "p12",
      src: "/gallery/Education-and-student-support.jpeg",
      title: "Community Service",
      category: "Events",
    },
  ];
}

export async function fetchVideos(): Promise<Video[]> {
  await new Promise((r) => setTimeout(r, 350));

  return [
    {
      id: "v1",
      src: "/gallery/satyakaruna-videv.mp4",
      poster: "/gallery/satya.png",
      title: "Satya Karuna Foundation Journey",
      category: "Stories",
    },
  ];
}

export const photoCategories = ["All", "Events", "Education", "Families", "Animals"];

export const videoCategories = ["All", "Stories", "Education", "Relief", "Environment"];
