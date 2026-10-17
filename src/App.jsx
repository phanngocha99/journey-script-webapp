import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Timeline,
  Forward,
  BookDashed,
  Activity,
  ShieldCheck,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
// Components
import Header from "./components/app/Header";
import Button from "./components/Button";
import StickyNote from "./components/app/StickyNote";
import Title from "./components/Title";
// Data & Assets
import {
  cardPrepareOfHomePageData,
  exploreCategoriesData,
} from "./data/landing-page";
import IconPrepare from "./assets/icon/JournalScript-Prepare.lottie";
import IconBadge from "./assets/icon/JournalScript-Badge.lottie";
import IconWishlist from "./assets/icon/JournalScript-Wishlist.lottie";
import IconExplore from "./assets/icon/JournalScript-Explore.lottie";
// Styles
import "./App.css";

function App() {
  const [activeExploreCategory, setActiveExploreCategory] = useState("best");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log({ email, message });
  };
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          } else {
            entry.target.classList.remove("in-view");
          }
        });
      },
      {
        threshold: 0.8,
      },
    );

    const animatedElements = document.querySelectorAll(
      ".hero-content-animate-on-load-left,.hero-content-animate-on-load-up,.hero-content-animate-on-load-down,.hero-content-animate-on-load-right,.section-title-animate-on-load-right,.section-btn-animate-on-load-up,.section-icon-animate-on-load-right,.prepare-card,.badge-card",
    );

    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <section id="hero-landing">
        <Header />
        <div className="hero-content-container">
          <div className="hero-content-text-container">
            <div className="hero-content-text">
              <h1 className="hero-title hero-content-animate-on-load-down">
                SCRIPT YOUR WAY <br /> AROUND THE WORLD
              </h1>
              <p className="hero-subtitle hero-content-animate-on-load-left">
                YOUR NEXT ADVENTURE STARTS HERE
              </p>

              <ul className="hero-features">
                <li className="hero-content-animate-on-load-up">
                  <span>●</span>Prepare, create, and manage every detail in one
                  plan
                </li>
                <li className="hero-content-animate-on-load-up">
                  <span>●</span>Turn your dream destinations into real
                  adventures
                </li>
                <li className="hero-content-animate-on-load-up">
                  <span>●</span>Celebrate your global experiences
                </li>
                <li className="hero-content-animate-on-load-up">
                  <span>●</span>Explore the world with confidence
                </li>
              </ul>
            </div>
            <div className="hero-content-btns hero-content-animate-on-load-right">
              <Button
                classValue={"btn-luxury"}
                label={"Create your journey"}
                icon={<ArrowRight />}
              />
              <Button
                classValue={"btn-primary"}
                label={"Your wishes journey"}
                icon={<ArrowRight />}
              />
            </div>
          </div>
          <div className="hero-contain-shape-container">
            <StickyNote />
          </div>
        </div>
      </section>

      <section id="prepare-landing">
        <div className="prepare-content-title-container">
          <div className="section-icon-animate-on-load-right">
            <div className="icon-section">
              <DotLottieReact src={IconPrepare} loop autoplay />
            </div>
          </div>
          <div className="prepare-content-text-container">
            <Title text="your journeys start here" className="animate-title" />
            <div className="section-btn-animate-on-load-up">
              <Button
                classValue={"btn-primary"}
                label={"Explore more"}
                icon={<ArrowRight />}
              />
            </div>
            <div className="section-subtitle">
              <div className="section-title-animate-on-load-right">
                Take your the step to <strong>prepare</strong> your
                journey.{" "}
              </div>
              <div className="section-title-animate-on-load-right">
                Keep all your journey plans in one place.
              </div>
            </div>
          </div>
        </div>
        <div className="prepare-contain-shape-container">
          <div className="prepare-landing-section-shape">
            {/* Fixed className below */}
            <div className="prepare-card-container">
              {Object.entries(cardPrepareOfHomePageData).map(
                ([key, item], index) => {
                  const IconComponent = LucideIcons[item.icon];

                  return (
                    <div
                      key={key}
                      className="prepare-card"
                      style={{ "--index": index }}
                    >
                      <div className="prepare-card-icon">
                        <span className="prepare-icon">
                          {IconComponent ? <IconComponent /> : null}
                        </span>
                        <span className="prepare-card-title">
                          {item.cardIconTitle}
                        </span>
                      </div>
                      <div className="prepare-card-content">
                        <h3>{item.cardContentTitle}</h3>
                        <p>{item.cardContent}</p>
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="badge-landing">
        <div className="badge-contain-shape-container">
          <div className="badge-card">
            <Award className="badge-icon" size={40} />
            <h1>10 Badges</h1>
            <h2>Celebrate your travel milestones.</h2>
            <p>
              {" "}
              Unlock your badges{" "}
              <span>
                <ArrowRight />
              </span>
            </p>
          </div>
          <div className="badge-card">
            <Timeline className="badge-icon" size={40} />
            <h1>Travel Timeline</h1>
            <h2>A chronological view of your adventures.</h2>
            <p>
              {" "}
              See Your Footprints{" "}
              <span>
                <ArrowRight />
              </span>
            </p>
          </div>
        </div>

        <div className="badge-content-title-container">
          <div className="section-icon-animate-on-load-right">
            <div className="icon-section">
              <DotLottieReact src={IconBadge} loop autoplay />
            </div>
          </div>
          <div className="badge-content-text-container">
            {" "}
            <Title text="achivement badges" className="animate-title" />
            <div className="section-subtitle">
              <div className="section-title-animate-on-load-right">
                Unlock <strong>achievements</strong> as you explore continents,
                visit countries, and engage with the community.{" "}
              </div>
            </div>
            <div className="section-btn-animate-on-load-up">
              <Button
                classValue={"btn-primary"}
                label={"Explore more"}
                icon={<ArrowRight />}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="wishlist-landing">
        <Title text="dream to destination" className="animate-title" />
        <div className="wishlist-content-container">
          <div className="wishlist-content-text-container">
            <div className="section-subtitle">
              <div className="section-title-animate-on-load-right">
                Make already visited countries.
                <br />
                Create <strong>wishlist</strong> for future adventures.{" "}
              </div>
            </div>
            <div className="section-btn-animate-on-load-up">
              <Button
                classValue={"btn-primary"}
                label={"Explore more"}
                icon={<ArrowRight />}
              />
            </div>
          </div>
          <div className="wishlist-contain-shape-container">
            <div className="wishlist-container">
              <div className="icon-section">
                <DotLottieReact src={IconWishlist} loop autoplay />
              </div>

              <div className="hexagon hex-eu">EU</div>
              <div className="hexagon hex-as">AS</div>
              <div className="hexagon hex-oc">OC</div>
              <div className="hexagon hex-an">AN</div>
              <div className="hexagon hex-af">AF</div>
              <div className="hexagon hex-sa">SA</div>
              <div className="hexagon hex-na">NA</div>
            </div>
          </div>
        </div>
      </section>

      <section id="explore-landing">
        <div className="explore-content-title-container">
          <div className="explore-content-text-container">
            <Title
              text="Explore the World with confidence"
              className="animate-title"
            />
            <div className="section-subtitle">
              <div className="section-title-animate-on-load-right">
                <strong>Discover</strong> breathtaking destinations and share
                your journeys{" "}
              </div>
            </div>

            <div className="section-btn-animate-on-load-up">
              <Button
                classValue={"btn-primary"}
                label={"Explore more"}
                icon={<ArrowRight />}
              />
            </div>
          </div>

          {/* <div className="section-icon-animate-on-load-right">
            <div className="icon-section">
              <DotLottieReact src={IconExplore} loop autoplay />
            </div>
          </div> */}
        </div>

        <div className="explore-content-shape-container">
          <div className="explore-feature">
            <div className="explore-card" role="button">
              <div className="explore-card-icon">
                {" "}
                <Forward size={30} />
              </div>
              <div className="explore-card-content">
                <h3>Share your journey</h3>
                <p>Post photos, tips &amp; routes</p>
              </div>{" "}
            </div>
            <div className="explore-card" role="button">
              <div className="explore-card-icon">
                <BookDashed size={26} />
              </div>
              <div className="explore-card-content">
                <h3>Publish your template</h3>
                <p>Share your journey plan</p>
              </div>
            </div>
          </div>

          <div className="explore-blog">
            <div className="explore-categories-header">
              <h2 className="explore-header-title">
                <div className="icon-section">
                  <DotLottieReact src={IconExplore} loop autoplay />
                </div>
                <p>Explore the world with confidence</p>
              </h2>
              <div className="explore-header-hint">Click card to expand</div>
            </div>

            <div className="explore-accordion-grid">
              {exploreCategoriesData.map((item) => {
                const isExpanded = activeExploreCategory === item.id;
                return (
                  <div
                    key={item.id}
                    className={`explore-category-card ${isExpanded ? "expanded" : "collapsed"}`}
                    style={{ backgroundImage: `url(${item.image})` }}
                    onClick={() => setActiveExploreCategory(item.id)}
                  >
                    <div className="explore-card-overlay">
                      {isExpanded ? (
                        <>
                          <div className="card-top-row">
                            <div className="top-icon">{item.icon}</div>
                          </div>
                          <div className="card-bottom-details">
                            <h2>{item.heroTitle}</h2>
                            <p>{item.description}</p>
                            <div className="expanded-footer">
                              <span className="tag-badge bottom-tag">
                                {item.count}
                              </span>
                              <span className="explore-btn">
                                Explore &rarr;
                              </span>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="explore-collapsed-title">
                          {item.title}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="contact-landing">
        <div className="contact-content-title-container">
          <div className="contact-content-text-container">
            <Title text="contact us" className="animate-title" />
            <div className="section-subtitle">
              <div className="section-title-animate-on-load-right">
                Get in touch with us
              </div>
            </div>
          </div>
        </div>
        <div className="get-in-touch-container">
          <div className="support-info-column">
            <div className="support-card-highlight">
              <div className="support-badge">
                <Activity size={16} className="pulse-icon" />
                <span>24/7 System Health & Support</span>
              </div>

              <h2>Get in touch</h2>

              <p>
                If you encounter any issue while using our website, please click
                below to report an incident and our team will assist you
                promptly[cite: 2]. You can track the response and stay connected
                with our support team from here![cite: 2]
              </p>

              <div className="service-pulse-action">
                <a
                  href="#service-pulse"
                  className="service-pulse-btn"
                  role="button"
                  tabIndex={0}
                >
                  <ShieldCheck size={20} />
                  <span>Launch ServicePulse</span>
                  <ArrowRight size={18} className="arrow-icon" />
                </a>
                <span className="btn-hint">
                  ⚡ Average response time: &lt; 15 mins
                </span>
              </div>
            </div>
          </div>

          <div className="feedback-form-column">
            <span className="form-subtitle">...or just submit this form</span>
            <div className="form-card">
              <h3>We would love to hear from you!</h3>
              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="email">Your email</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn" role="button">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
