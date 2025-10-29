"use client";
import React from "react";
import "../compoverview/compoverview.css";
import { Container, Grid } from "@mui/material";
import Image from "next/image";
import mainImage from "../../../../../public/company-overview-img-1.jpg";
import Link from "next/link";
const CompanyOverview = () => {
  return (
    <section id="company_overview" className="company_overview">
      <Container maxWidth="lg">
        <div className="faq_head">
          <h3>
            Best Car Rental in Musaffah Abu Dhabi - Injaz Rent A Car
          </h3>
        </div>
        <Grid container sx={{ alignItems: "center" }} spacing={4}>
          <Grid item xs={12} sm={6} md={6} lg={6}>
        <div className="overview_text" style={{ padding: "0px 10px" }}>
          <p style={{ marginBottom: "0.5rem" }}>
            Injaz Rent a Car is your trusted choice for car rental in Abu Dhabi and Musaffah. Whether you're searching "rent a car near me," planning a quick daily car rental, or comparing monthly car rental offers, our team makes it simple, fast, and affordable. Choose self-drive car rental for total freedom or book a car rental with driver for effortless commutes. From economy and sedan to SUV and luxury car rental, we keep pricing transparent and service 24/7.
          </p>
          <p style={{ marginBottom: "0.5rem" }}>
            Looking for the best car rental deals or rent a car without deposit? Injaz specializes in no-deposit car rental Abu Dhabi options with flexible weekly, monthly, and long-term plans. We serve city hotspots and residential areas—Musaffah, Shabiya, Khalifa City, MBZ, Baniyas, Yas Island—with quick delivery and friendly support. Book online and drive with confidence.
          </p>
        </div>
          </Grid>
          <Grid
            item
            xs={12}
            sm={6}
            md={6}
            lg={6}
            sx={{
              display: "flex",
              justifyContent: "end",
              alignItems: "center",
            }}
          >
            <div className="image_container">
              <Image
                src={mainImage}
                alt="company image"
                loading="lazy"
                width={400}
                height={200}
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '16px'
                }}
              />
            </div>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

export default CompanyOverview;
