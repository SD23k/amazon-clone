
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


// Import your products array
import products from "./products";

function ProductSwiper() {
  return (
    <div style={{ width: "95%", margin: "auto", marginTop: "1rem", marginBottom: "2rem", background: "#f1c9b5ff", padding: "2rem", borderRadius: "8px" }}>
      <Swiper
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={20}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        loop
      >
        {products.slice(0, 10).map((product, idx) => (
          <SwiperSlide key={idx}>
            <div
              style={{
                background: "#fff",
                border: "1px solid #e3e3e3",
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                padding: "1rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "320px",
                justifyContent: "center",
                color:"black"
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{ width: "90px", height: "90px", objectFit: "contain" }}
              />
              <h3 style={{ fontSize: "1rem", margin: "1rem 0 .5rem" }}>
                {product.title}
              </h3>
              <span style={{ color: "#b12704", fontWeight: "bold" }}>
                {product.price}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default ProductSwiper;
