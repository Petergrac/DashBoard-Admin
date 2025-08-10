import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const popularTechContent = [
  {
    id: 1,
    title: "AI Breakthroughs",
    badge: "New",
    image: "https://images.pexels.com/photos/technology-icon-collection.png",
    count: 120,
  },
  {
    id: 2,
    title: "Cloud Computing",
    badge: "Hot",
    image: "https://images.pexels.com/photos/technology-logo-vector.png",
    count: 95,
  },
  {
    id: 3,
    title: "Startup Logos",
    badge: "Trending",
    image: "https://images.pexels.com/photos/tech-startup-logos-grid.png",
    count: 75,
  },
  {
    id: 4,
    title: "Tech Company Brands",
    badge: "Featured",
    image:
      "https://images.pexels.com/photos/slack-firefox-paypal-ebay-logos.png",
    count: 60,
  },
];
const latestTransactions = [
  {
    id: 1,
    title: "Subscription Renewal",
    badge: "Recurring",
    image: "https://images.pexels.com/photos/4968630/pexels-photo-4968630.jpeg",
    count: 45,
  },
  {
    id: 2,
    title: "Service Payment",
    badge: "Completed",
    image: "https://images.pexels.com/photos/4386427/pexels-photo-4386427.jpeg",
    count: 62,
  },
  {
    id: 3,
    title: "Online Purchase",
    badge: "New",
    image: "https://images.pexels.com/photos/5632370/pexels-photo-5632370.jpeg",
    count: 38,
  },
  {
    id: 4,
    title: "Refund Processed",
    badge: "Reversed",
    image: "https://images.pexels.com/photos/6326377/pexels-photo-6326377.jpeg",
    count: 12,
  },
  {
    id: 5,
    title: "Donation Sent",
    badge: "Charity",
    image: "https://images.pexels.com/photos/6646915/pexels-photo-6646915.jpeg",
    count: 8,
  },
];

const CardList = ({ title }: { title: string }) => {
  const list =
    title === "Popular Content" ? popularTechContent : latestTransactions;
  return (
    <div>
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2">
        {list.map((item) => (
          <Card
            key={item.id}
            className="flex-row items-center justify-between gap-3 p-4"
          >
            <div className="flex flex-row gap-8">
              <div className="w-12 h-12 rounded-sm relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-0 flex  items-start flex-col justify-start">
                <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                <Badge variant='secondary'>{item.badge}</Badge>
              </CardContent>
            </div>
             <CardFooter>{item.count / 1000}k</CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CardList;
