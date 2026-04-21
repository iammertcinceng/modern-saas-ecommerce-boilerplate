"use client";

import { ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { ImageWithFallback } from './errors/ImageWithFallback';
import Link from 'next/link';

interface ProductCardProps {
  id: string | number;
  name: string;
  price: number;
  image: string;
  category?: string;
  onAddToCart?: (id: string | number) => void;
  onClick?: (id: string | number) => void;
}

export function ProductCard({ id, name, price, image, onAddToCart, onClick }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group bg-card border border-border">
      <Link href={`/products/${id}`}>
        <div className="aspect-square overflow-hidden bg-muted cursor-pointer">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4 cursor-pointer">
          <h3 className="text-foreground mb-2">{name}</h3>
          <p className="text-primary font-semibold">{price.toLocaleString('tr-TR')} ₺</p>
        </CardContent>
      </Link>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full"
          onClick={(e: { stopPropagation: () => void; }) => {
            e.stopPropagation();
            onAddToCart?.(id);
          }}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Sepete Ekle
        </Button>
      </CardFooter>
    </Card>
  );
}
