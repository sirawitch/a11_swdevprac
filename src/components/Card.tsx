"use client";
import InteractiveCard from "./InteractiveCard";
import Rating from "@mui/material/Rating";
import Image from "next/image";

interface CardProps {
  venueName: string;
  imgSrc: string;
  rating?: number | null;
  onRatingChange?: (rating: number | null) => void;
}

export default function Card({ venueName, imgSrc, rating, onRatingChange }: CardProps) {
  const ratingId = `${venueName} Rating`;
  return (
    <InteractiveCard>
      <div className="w-full h-[70%] relative rounded-t-lg bg-white">
        <Image
          src={imgSrc}
          alt="Card"
          width={500}
          height={500}
          className="object-cover rounded-t-lg"
        />
      </div>
      <div className="w-full h-[30%] p-[10px] text-black flex flex-col gap-2">
        {venueName}
        {typeof onRatingChange === "function" && rating !== undefined ? (
          <Rating
            id={ratingId}
            name={ratingId}
            data-testid={ratingId}
            value={rating}
            onChange={(e, newValue) => {
              // let the Rating handle the pointer and update itself, but stop propagation
              e.stopPropagation();
              // guard the optional callback
              onRatingChange?.(newValue);
            }}
            onClick={(e) => {
              // stop the event from bubbling to the Link wrapper so clicking stars doesn't navigate
              e.stopPropagation();
            }}
            onPointerDown={(e) => {
              // stop propagation on pointer down but don't prevent the default pointer handling
              e.stopPropagation();
            }}
          />
        ) : null}
      </div>
    </InteractiveCard>
  );
}