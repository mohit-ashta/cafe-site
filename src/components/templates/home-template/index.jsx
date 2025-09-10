import { Layout } from "@/components/organisms/layout";
import React from "react";
import { Banner } from "@/components/organisms/home/banner";
import { Schedule } from "@/components/organisms/home/schedule";
import { Features } from "@/components/organisms/home/features";
import { WhyChoose } from "@/components/organisms/home/why-choose";
import { Ondelivery } from "@/components/organisms/home/on-delivery";
import { Trending } from "@/components/organisms/home/trending";

export const HomeTemplate = () => {
  return (
    <Layout>
      <Banner />
      <Schedule />
      <Features />
      <WhyChoose />
      <Ondelivery />
      <Trending />
    </Layout>
  );
};
