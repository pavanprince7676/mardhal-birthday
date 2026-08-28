import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ChevronDown, Clock3, Gift, Heart,
  ImagePlus, Mail, Music2, Pause, Play, Sparkles, Upload,
  Video, X, Volume2, VolumeX, LockKeyhole, Settings2, Trash2
} from "lucide-react";
import { db, firebaseReady } from "./firebase";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  query,
  orderBy
} from "firebase/firestore";

const DEFAULT_CONTENT = {
  letter: `Dearest Mardhal, my precious Jaanu, 🌸✨

Happy 20th Birthday, my love! 🎂🎉 Today isn’t just another day on the calendar—it marks the beginning of a beautiful new chapter, and my heart is overflowing with so much love and gratitude for you. 🥺💖

Looking at you today, stepping into your twenties, my heart drifts back through these four unforgettable years of our journey together. ⏳💫 Four years of learning every shade of your heart, four years of quiet laughter, deep comfort, and falling deeper in love with you with every breath. 🌿 Whether you are being my sweet Nimmi, my adorable Chummi, or teasing you as my Tummi, every little piece of who you are has completely stolen my heart. 🧸❤️ Every single memory we’ve woven together over these four years has become my absolute favourite story. 📖✨

Thank you for your warmth, your radiant smile that effortlessly lights up my entire world, and the pure, gentle kindness of your soul. 🌟 Loving you for these past four years has been the greatest gift of my life. With you, Jaanu, love feels safe, magical, and like coming home. 🕊️💍

As you step into your 20s, my lovely Chummi, I pray this year wraps you in endless peace, boundless joy, and unshakable happiness. 🌸✨ May every single dream your heart holds come true, and may life give you countless reasons to keep smiling that beautiful smile. 🌈 Through every high, every low, and every tomorrow, remember that my hand is in yours, and my love is forever tied to your soul. 🤝♾️

Happy 20th Birthday, my forever Nimmi, my Tummi, my Jaanu. 🎂👑 Here’s to you, to our four beautiful years, and to a lifetime of celebrating every second by your side. 🥂🌹

With all my love, my entire soul, and forever, ❤️🔐✨.`,

  reasons: [
    "Your beautiful smile ❤️","Your kindness","The way you care",
    "Your beautiful heart","The happiness you bring","Your unforgettable little habits",
    "The way you understand","You make ordinary moments special","Your strength","Your dreams",
    "Your honesty","Your laugh 😂❤️","Your beautiful personality","The comfort you bring",
    "Your patience","Our amazing memories","The way you make me smile","Your uniqueness",
    "The little things only you do","Simply because you are YOU ❤️"
  ],
  surprise: "You are one of the most beautiful chapters of my story. ❤️",
  signature: "With love, always pavan.",
  songTitle: "Our Special Song",
  songArtist: "prince pavan",
  songUrl: ""
};

const DEMO_MEDIA = [
  { id:"demo1", type:"image", url:"https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1400&q=85", title:"Some moments become memories..." },
  { id:"demo2", type:"image", url:"https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1400&q=85", title:"Some memories become forever..." },
  { id:"demo3", type:"image", url:"https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=1400&q=85", title:"Some people become your favourite part of life. ❤️" }
];

function Glass({children,className=""}) {
  return <div className={`glass ${className}`}>{children}</div>;
}

function Particles() {
  const items = useMemo(() => Array.from({length:55},(_,i)=>({
    id:i,left:Math.random()*100,size:1+Math.random()*3,duration:10+Math.random()*18,delay:-Math.random()*20
  })),[]);
  return <div className="particles">{items.map(p=><span key={p.id} style={{
    left:`${p.left}%`,width:p.size,height:p.size,animationDuration:`${p.duration}s`,animationDelay:`${p.delay}s`
  }}/>)}</div>;
}

function Love3DScene() {
  return (
    <div className="love3d-scene" aria-hidden="true">
      <div className="love3d-glow" />

      <div className="love3d-orbit orbit-one" />
      <div className="love3d-orbit orbit-two" />

      <div className="love3d-heart">
        <div className="heart-shine" />
        <span>♥</span>
      </div>

      <div className="love3d-particle particle-one">♥</div>
      <div className="love3d-particle particle-two">✦</div>
      <div className="love3d-particle particle-three">♥</div>
      <div className="love3d-particle particle-four">✦</div>
    </div>
  );
}


function Countdown() {
  const target = new Date("2026-08-31T00:00:00+05:30").getTime();
  const [left,setLeft] = useState(Math.max(0,target-Date.now()));
  useEffect(()=>{const t=setInterval(()=>setLeft(Math.max(0,target-Date.now())),1000);return()=>clearInterval(t)},[]);
  if(left<=0) return <div className="today">Today is YOUR DAY, Mardhal! 🎂❤️</div>;
  const d=Math.floor(left/86400000), h=Math.floor(left%86400000/3600000), m=Math.floor(left%3600000/60000), s=Math.floor(left%60000/1000);
  return <div className="countdown">{[["Days",d],["Hours",h],["Minutes",m],["Seconds",s]].map(([l,v])=>
    <Glass key={l} className="time"><b>{String(v).padStart(2,"0")}</b><small>{l}</small></Glass>)}</div>;
}

function Intro({onStart}) {
  return <motion.div className="intro" initial={{opacity:1}} exit={{opacity:0,scale:1.04}}>
    <Glass className="intro-card">
      <span className="eyebrow">A little birthday universe</span>
      <h1>Happy 20th<br/>Birthday,<br/><em>Mardhal ❤️</em></h1>
      <p className="date">31 • 08 • 2026</p>
      <p className="lead">Today isn't just another day...<br/>Today is the day my Mardhal was born. ❤️</p>
      <button className="btn" onClick={onStart}><Sparkles size={17}/> Begin Our Story</button>
    </Glass>
  </motion.div>;
}

function MusicPlayer({ content, setContent }) {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const toggle = async () => {
    if (!content.songUrl || !audioRef.current) {
      return;
    }

    if (audioRef.current.paused) {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.error(
          "Audio play failed:",
          error
        );
      }
    } else {
      audioRef.current.pause();
      setPlaying(false);
    }
  };

  // ----------------------------------------
  // UPLOAD SONG
  // ----------------------------------------

  const uploadSong = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const cloud =
      import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

    const preset =
      import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloud || !preset) {
      alert(
        "Add Cloudinary values to .env first."
      );
      return;
    }

    try {
      setUploading(true);

      const fd = new FormData();

      fd.append("file", file);
      fd.append("upload_preset", preset);

      // Upload audio to Cloudinary
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloud}/video/upload`,
        {
          method: "POST",
          body: fd,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error?.message ||
            "Music upload failed"
        );
      }

      const songTitle =
        content.songTitle === "Our Special Song"
          ? file.name.replace(
              /\.[^/.]+$/,
              ""
            )
          : content.songTitle;

      // ----------------------------------------
      // SAVE TO FIRESTORE
      // ----------------------------------------

      await setDoc(
        doc(db, "website", "content"),
        {
          songUrl: data.secure_url,
          songTitle: songTitle,
          songArtist:
            content.songArtist || "",
          songUpdatedAt: Date.now(),
        },
        {
          merge: true,
        }
      );

      // ----------------------------------------
      // UPDATE CURRENT PAGE
      // ----------------------------------------

      setContent((prev) => ({
        ...prev,
        songUrl: data.secure_url,
        songTitle: songTitle,
      }));

      setProgress(0);
      setPlaying(false);

      alert(
        "🎵 Song uploaded and saved successfully!"
      );

    } catch (error) {
      console.error(
        "Music upload error:",
        error
      );

      alert(
        `Music upload failed: ${error.message}`
      );

    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <Glass className="song-card">

      <div className="album">
        ❤️
      </div>

      <div className="song-main">

        <div className="eyebrow">
          Our Song
        </div>

        {/* SONG TITLE */}

        <input
          className="input"
          value={content.songTitle}
          onChange={(e) =>
            setContent({
              ...content,
              songTitle: e.target.value,
            })
          }
          placeholder="Song title"
        />

        {/* ARTIST */}

        <input
          className="input"
          value={content.songArtist}
          onChange={(e) =>
            setContent({
              ...content,
              songArtist: e.target.value,
            })
          }
          placeholder="Artist"
        />

        {/* UPLOAD */}

        <label className="upload">

          <Upload size={16} />

          {uploading
            ? "Uploading song..."
            : "Upload your song"}

          <input
            type="file"
            accept="audio/*"
            onChange={uploadSong}
            disabled={uploading}
          />

        </label>

        {/* PLAYER */}

        {content.songUrl && (
          <>

            <input
              className="range"
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => {

                const value =
                  Number(e.target.value);

                setProgress(value);

                if (
                  audioRef.current &&
                  audioRef.current.duration
                ) {
                  audioRef.current.currentTime =
                    (value / 100) *
                    audioRef.current.duration;
                }

              }}
            />

            <div className="player-row">

              {/* PLAY / PAUSE */}

              <button
                className="circle"
                onClick={toggle}
              >
                {playing ? (
                  <Pause />
                ) : (
                  <Play />
                )}
              </button>

              {/* MUTE */}

              <button
                className="circle"
                onClick={() => {

                  const newMuted =
                    !muted;

                  setMuted(newMuted);

                  if (audioRef.current) {
                    audioRef.current.muted =
                      newMuted;
                  }

                }}
              >
                {muted ? (
                  <VolumeX />
                ) : (
                  <Volume2 />
                )}
              </button>

              {/* VISUALIZER */}

              <div
                className={`visualizer ${
                  playing
                    ? "active"
                    : ""
                }`}
              >
                {Array.from(
                  { length: 12 },
                  (_, i) => (
                    <i key={i} />
                  )
                )}
              </div>

            </div>

            {/* AUDIO */}

            <audio
              ref={audioRef}
              src={content.songUrl}
              preload="metadata"

              onTimeUpdate={() => {

                if (
                  audioRef.current &&
                  audioRef.current.duration
                ) {
                  setProgress(
                    (audioRef.current
                      .currentTime /
                      audioRef.current
                        .duration) *
                      100
                  );
                }

              }}

              onEnded={() => {
                setPlaying(false);
                setProgress(0);
              }}
            />

          </>
        )}

        {!content.songUrl && (
          <p className="muted">
            Upload your special song
            to play it here 🎵❤️
          </p>
        )}

      </div>

    </Glass>
  );
}

function Letter({content,setContent}) {
  const [open,setOpen]=useState(false);
  return <section id="letter"><div className="section-head"><span className="eyebrow">From my heart</span><h2>A Letter For My Mardhal ❤️</h2></div>
    <Glass className="letter">
      <Mail size={58}/><h3>Open My Heart</h3>
      <button className="btn" onClick={()=>setOpen(!open)}>{open?"Close My Heart":"Open My Heart 💌"}</button>
      <AnimatePresence>{open&&<motion.div className="letter-body" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
        <textarea className="textarea" value={content.letter} onChange={e=>setContent({...content,letter:e.target.value})}/>
      </motion.div>}</AnimatePresence>
    </Glass>
  </section>;
}

function Gallery({media,setMedia,type,onDelete}) {
  const filtered=media.filter(x=>x.type===type);
  return <div className="gallery">{filtered.length?filtered.map(item=><motion.div layout key={item.id} className="media" whileHover={{scale:1.02}}>
    {type==="image"?<img src={item.url} loading="lazy" alt={item.title||"Memory"}/>:<video src={item.url} preload="metadata" controls={false}/>}
    <div className="media-caption"><span>{item.title||"Our memory ❤️"}</span><button onClick={()=>onDelete(item.id)} title="Delete"><Trash2 size={14}/></button></div>
  </motion.div>):<Glass className="empty"><ImagePlus size={35}/><p>Add your memories from the Admin panel.</p></Glass>}</div>;
}

function Reasons({content,setContent}) {
  const [flipped,setFlipped]=useState(null);
  return <section id="reasons"><div className="section-head"><span className="eyebrow">Twenty little things</span><h2>20 Reasons Why Mardhal Is Special ❤️</h2></div>
    <div className="reasons">{content.reasons.map((r,i)=><motion.div key={i} className={`reason ${flipped===i?"flipped":""}`} onClick={()=>setFlipped(flipped===i?null:i)} whileTap={{scale:.97}}>
      <div className="reason-inner"><Glass className="reason-face front"><b>{String(i+1).padStart(2,"0")}</b><small>Tap to reveal</small></Glass><Glass className="reason-face back"><span>❤️</span><p>{r}</p></Glass></div>
    </motion.div>)}</div>
  </section>;
}

function Timeline() {
  const items=[
    ["Chapter 01","✨ The Beginning","[we met like casual friends with sharing of my notes]"],
    ["Chapter 02","❤️ Our First Special Memory","[the day which im went tirupati ur not feeling good bcoz ur not talked with me an many hours]"],
    ["Chapter 03","📸 That Beautiful Day","[the day which you not taken time to express the ur love with me]"],
    ["Chapter 04","😂 Our Craziest Moment","[the day when im with u my maa saw but current has gone we scared too much]"],
    ["Chapter 05","🌸 A Day I'll Never Forget","[the day which u will not afraid about anything ntg is more than me]"],
    ["31 August 2026","🎂 Mardhal Turns 20","And today becomes another beautiful chapter. ❤️"]
  ];
  return <section id="story"><div className="section-head"><span className="eyebrow">Our journey</span><h2>Our Story ❤️</h2></div><div className="timeline">{items.map((x,i)=><motion.div className={`timeline-item ${i%2?"right":""}`} key={i} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><span className="dot"/><Glass><small>{x[0]}</small><h3>{x[1]}</h3><p>{x[2]}</p></Glass></motion.div>)}</div></section>;
}

function Cinematic({media,onClose}) {
  const items=media.length?media:DEMO_MEDIA;
  const [index,setIndex]=useState(0), [auto,setAuto]=useState(false);
  useEffect(()=>{if(!auto)return;const t=setInterval(()=>setIndex(i=>(i+1)%items.length),5000);return()=>clearInterval(t)},[auto,items.length]);
  const item=items[index];
  return <div className="cinematic"><button className="close" onClick={onClose}><X/></button>
    <div className="cinematic-media">{item.type==="video"?<video src={item.url} autoPlay controls playsInline/>:<img src={item.url} alt="Memory"/>}</div>
    <div className="cinematic-gradient"/>
    <div className="cinematic-caption">{item.title||"Some memories become forever... ❤️"}</div>
    <div className="cinematic-controls">
      <button className="circle" onClick={()=>setIndex((index-1+items.length)%items.length)}><ArrowLeft/></button>
      <button className="btn" onClick={()=>setAuto(!auto)}>{auto?<Pause/>:<Play/>}{auto?" Pause":" Play"}</button>
      <button className="circle" onClick={()=>setIndex((index+1)%items.length)}><ArrowRight/></button>
    </div>
  </div>;
}

function Admin({
  content,
  setContent,
  media,
  setMedia,
  onClose,
  saveMediaItem,
  removeMediaItem,
  saveContent
}) {
  const [pass, setPass] = useState("");
  const [authed, setAuthed] = useState(
    sessionStorage.getItem("mardhalAdmin") === "yes"
  );
  const [tab, setTab] = useState("content");
  const [uploading, setUploading] = useState(false);

  const adminPassword =
    import.meta.env.VITE_ADMIN_PASSWORD || "mardhal20";

  const uploadCloud = async (file, type) => {
    const cloud = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloud || !preset) {
      alert("Add Cloudinary values to .env first.");
      return;
    }

    try {
      setUploading(true);

      const fd = new FormData();
      fd.append("file", file);
      fd.append("upload_preset", preset);

      const resourceType = type === "image" ? "image" : "video";

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloud}/${resourceType}/upload`,
        {
          method: "POST",
          body: fd
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error?.message || "Cloudinary upload failed"
        );
      }

      const newItem = {
        id: crypto.randomUUID(),
        type,
        url: data.secure_url,
        title: file.name.replace(/\.[^/.]+$/, ""),
        createdAt: Date.now()
      };

      // Save to Firebase Firestore
      await saveMediaItem(newItem);

      // Update screen immediately
      setMedia((m) => [...m, newItem]);

      alert(
        type === "image"
          ? "📸 Photo uploaded and saved successfully!"
          : "🎬 Video uploaded and saved successfully!"
      );
    } catch (error) {
      console.error(error);
      alert(`Upload failed: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const addFiles = async (e, type) => {
    const files = [...(e.target.files || [])];

    if (!files.length) return;

    for (const file of files) {
      await uploadCloud(file, type);
    }

    e.target.value = "";
  };

  const deleteItem = async (id) => {
    const ok = window.confirm(
      "Are you sure you want to delete this memory?"
    );

    if (!ok) return;

    try {
      await removeMediaItem(id);

      setMedia((m) => m.filter((x) => x.id !== id));

      alert("Memory removed from the website.");
    } catch (error) {
      console.error(error);
      alert(`Delete failed: ${error.message}`);
    }
  };

  const updateTitle = (id, title) => {
    setMedia((m) =>
      m.map((item) =>
        item.id === id
          ? { ...item, title }
          : item
      )
    );
  };

  const saveAllContent = async () => {
    try {
      await saveContent(content);
      alert("❤️ Content saved successfully!");
    } catch (error) {
      console.error(error);
      alert(`Could not save content: ${error.message}`);
    }
  };

  if (!authed) {
    return (
      <div className="admin-overlay">
        <Glass className="admin-login">
          <LockKeyhole size={45} />

          <h2>Private Admin</h2>

          <input
            className="input"
            type="password"
            placeholder="Secret password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />

          <button
            className="btn"
            onClick={() => {
              if (pass === adminPassword) {
                sessionStorage.setItem(
                  "mardhalAdmin",
                  "yes"
                );

                setAuthed(true);
              } else {
                alert("Wrong password");
              }
            }}
          >
            Enter
          </button>

          <button
            className="text-btn"
            onClick={onClose}
          >
            Close
          </button>
        </Glass>
      </div>
    );
  }

  return (
    <div className="admin-overlay">
      <Glass className="admin-panel">

        <div className="admin-top">
          <div>
            <span className="eyebrow">
              Private controls
            </span>

            <h2>Mardhal Birthday Studio</h2>
          </div>

          <button
            className="circle"
            onClick={onClose}
          >
            <X />
          </button>
        </div>

        <div className="tabs">
          <button
            className={tab === "content" ? "active" : ""}
            onClick={() => setTab("content")}
          >
            Content
          </button>

          <button
            className={tab === "media" ? "active" : ""}
            onClick={() => setTab("media")}
          >
            Media
          </button>
        </div>

        {tab === "content" ? (
          <div className="admin-grid">

            <label>
              Birthday letter

              <textarea
                className="textarea"
                value={content.letter}
                onChange={(e) =>
                  setContent({
                    ...content,
                    letter: e.target.value
                  })
                }
              />
            </label>

            <label>
              Surprise message

              <textarea
                className="textarea"
                value={content.surprise}
                onChange={(e) =>
                  setContent({
                    ...content,
                    surprise: e.target.value
                  })
                }
              />
            </label>

            <label>
              Song title

              <input
                className="input"
                value={content.songTitle}
                onChange={(e) =>
                  setContent({
                    ...content,
                    songTitle: e.target.value
                  })
                }
              />
            </label>

            <label>
              Song artist

              <input
                className="input"
                value={content.songArtist}
                onChange={(e) =>
                  setContent({
                    ...content,
                    songArtist: e.target.value
                  })
                }
              />
            </label>

            <label>
              Signature

              <input
                className="input"
                value={content.signature}
                onChange={(e) =>
                  setContent({
                    ...content,
                    signature: e.target.value
                  })
                }
              />
            </label>

            <label>
              20 reasons

              <textarea
                className="textarea"
                value={content.reasons.join("\n")}
                onChange={(e) =>
                  setContent({
                    ...content,
                    reasons: e.target.value
                      .split("\n")
                      .slice(0, 20)
                  })
                }
              />
            </label>

            <button
              className="btn save"
              onClick={saveAllContent}
            >
              ❤️ Save Content
            </button>

          </div>
        ) : (
          <div>

            <div className="upload-row">

              <label
                className={`upload ${
                  uploading ? "disabled" : ""
                }`}
              >
                <ImagePlus />

                {uploading
                  ? "Uploading..."
                  : "Upload photos"}

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploading}
                  onChange={(e) =>
                    addFiles(e, "image")
                  }
                />
              </label>

              <label
                className={`upload ${
                  uploading ? "disabled" : ""
                }`}
              >
                <Video />

                {uploading
                  ? "Uploading..."
                  : "Upload videos"}

                <input
                  type="file"
                  accept="video/*"
                  multiple
                  disabled={uploading}
                  onChange={(e) =>
                    addFiles(e, "video")
                  }
                />
              </label>

            </div>

            <div className="admin-media">

              {media.map((x) => (
                <div key={x.id}>

                  {x.type === "image" ? (
                    <img
                      src={x.url}
                      alt={x.title || "Memory"}
                    />
                  ) : (
                    <video
                      src={x.url}
                      controls
                    />
                  )}

                  <input
                    className="input"
                    value={x.title || ""}
                    onChange={(e) =>
                      updateTitle(
                        x.id,
                        e.target.value
                      )
                    }
                    onBlur={async () => {
                      try {
                        await saveMediaItem({
                          ...x,
                          title:
                            x.title || "Our Memory ❤️"
                        });
                      } catch (error) {
                        console.error(error);
                      }
                    }}
                  />

                  <button
                    className="text-btn danger"
                    onClick={() =>
                      deleteItem(x.id)
                    }
                  >
                    Delete
                  </button>

                </div>
              ))}

            </div>

          </div>
        )}

        <button
          className="btn save"
          onClick={onClose}
        >
          Done
        </button>

      </Glass>
    </div>
  );
}

export default function App() {
  const [intro, setIntro] = useState(true);

  const [content, setContent] =
    useState(DEFAULT_CONTENT);

  const [media, setMedia] = useState([]);

  const [cinematic, setCinematic] =
    useState(false);

  const [admin, setAdmin] =
    useState(false);

  const [surprise, setSurprise] =
    useState(false);

  const [loaded, setLoaded] =
    useState(false);

  // ----------------------------------------
  // LOAD CONTENT + MEDIA FROM FIREBASE
  // ----------------------------------------

  useEffect(() => {
    const loadFirebaseData = async () => {
      if (!firebaseReady || !db) {
        console.warn(
          "Firebase is not configured."
        );

        // Local fallback
        const saved =
          localStorage.getItem(
            "mardhal-content"
          );

        if (saved) {
          try {
            setContent({
              ...DEFAULT_CONTENT,
              ...JSON.parse(saved)
            });
          } catch {}
        }

        const savedMedia =
          localStorage.getItem(
            "mardhal-media"
          );

        if (savedMedia) {
          try {
            setMedia(
              JSON.parse(savedMedia)
            );
          } catch {}
        }

        setLoaded(true);
        return;
      }

      try {
        // Get website content
        const contentSnap = await getDoc(
          doc(db, "website", "content")
        );

        if (contentSnap.exists()) {
          setContent({
            ...DEFAULT_CONTENT,
            ...contentSnap.data()
          });
        }

        // Get media
        const mediaQuery = query(
          collection(db, "media"),
          orderBy("createdAt", "asc")
        );

        const mediaSnap =
          await getDocs(mediaQuery);

        const firebaseMedia =
          mediaSnap.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }));

        setMedia(firebaseMedia);

        console.log(
          "🔥 Firebase data loaded:",
          firebaseMedia.length,
          "media files"
        );
      } catch (error) {
        console.error(
          "Firebase loading failed:",
          error
        );

        alert(
          "Could not load Firebase data. Check your Firestore rules."
        );
      }

      setLoaded(true);
    };

    loadFirebaseData();
  }, []);

  // ----------------------------------------
  // SAVE CONTENT TO FIREBASE
  // ----------------------------------------

  const saveContent = async (newContent) => {
    if (!firebaseReady || !db) {
      localStorage.setItem(
        "mardhal-content",
        JSON.stringify(newContent)
      );

      return;
    }

    await setDoc(
      doc(db, "website", "content"),
      newContent,
      { merge: true }
    );
  };

  // ----------------------------------------
  // SAVE MEDIA ITEM TO FIREBASE
  // ----------------------------------------

  const saveMediaItem = async (item) => {
    if (!firebaseReady || !db) {
      return;
    }

    await setDoc(
      doc(db, "media", item.id),
      {
        type: item.type,
        url: item.url,
        title: item.title || "",
        createdAt:
          item.createdAt || Date.now()
      },
      { merge: true }
    );
  };

  // ----------------------------------------
  // DELETE MEDIA FROM FIREBASE
  // ----------------------------------------

  const removeMediaItem = async (id) => {
    if (!firebaseReady || !db) {
      return;
    }

    await deleteDoc(
      doc(db, "media", id)
    );
  };

  // ----------------------------------------
  // LOCAL FALLBACK
  // ----------------------------------------

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      "mardhal-content",
      JSON.stringify(content)
    );

    localStorage.setItem(
      "mardhal-media",
      JSON.stringify(media)
    );
  }, [content, media, loaded]);

  // ----------------------------------------
  // DELETE BUTTON FROM GALLERY
  // ----------------------------------------

  const deleteMedia = async (id) => {
    try {
      await removeMediaItem(id);

      setMedia((m) =>
        m.filter((x) => x.id !== id)
      );
    } catch (error) {
      console.error(error);

      alert(
        `Could not delete memory: ${error.message}`
      );
    }
  };

  return (
    <>
      <Particles />

      <div className="orb orb-a" />
      <div className="orb orb-b" />

      <AnimatePresence>
        {intro && (
          <Intro
            onStart={() =>
              setIntro(false)
            }
          />
        )}
      </AnimatePresence>

      <header className="nav glass">
        <a href="#home">
          Mardhal ❤️
        </a>

        <div className="navlinks">
          <a href="#memories">
            Memories
          </a>

          <a href="#story">
            Story
          </a>

          <a href="#reasons">
            20 Reasons
          </a>

          <a href="#surprise">
            Surprise
          </a>
        </div>

        <button
          className="circle"
          onClick={() =>
            setAdmin(true)
          }
          title="Admin"
        >
          <Settings2 size={17} />
        </button>
      </header>

      <main>

        <section
          className="hero"
          id="home"
        >
          <div className="hero-content">

            <span className="eyebrow">
              31 August 2026 • A special soul
            </span>

            <h1>
              20{" "}
              <em>
                Years of a Beautiful Soul
              </em>
            </h1>

            <p>
              There are some people who
              simply become a beautiful
              part of our story. Today is
              about celebrating one of
              those people —{" "}
              <b>Mardhal</b>. ❤️
            </p>

            <a
              className="btn"
              href="#countdown"
            >
              🎂 Celebrate Your Day
            </a>

            <div className="scroll">
              <ChevronDown />
            </div>

          </div>
        </section>

        <section id="countdown">
          <div className="section-head">

            <span className="eyebrow">
              31 August 2026
            </span>

            <h2>
              Your Special Day 🎂
            </h2>

            <p>
              Every second brings us
              closer to celebrating your
              beautiful 20th chapter.
            </p>

          </div>

          <Glass className="count-wrap">
            <Countdown />
          </Glass>
        </section>

        <Letter
          content={content}
          setContent={setContent}
        />

        <section id="memories">

          <div className="section-head">

            <span className="eyebrow">
              Our Gallery
            </span>

            <h2>
              Our Memories 📸❤️
            </h2>

            <p>
              Every picture has a story.
              Every memory has a feeling.
            </p>

          </div>

          <Gallery
            media={media}
            type="image"
            onDelete={deleteMedia}
          />

        </section>

        <section id="videos">

          <div className="section-head">

            <span className="eyebrow">
              Moving memories
            </span>

            <h2>
              Our Little Movies 🎬❤️
            </h2>

            <p>
              Because some memories deserve
              to move, laugh and breathe.
            </p>

          </div>

          <Gallery
            media={media}
            type="video"
            onDelete={deleteMedia}
          />

        </section>

        <section id="song">

          <div className="section-head">

            <span className="eyebrow">
              Press play
            </span>

            <h2>
              Our Song, Mardhal 🎵❤️
            </h2>

            <p>
              Press play and let the memories
              speak...
            </p>

          </div>

          <MusicPlayer
            content={content}
            setContent={setContent}
          />

        </section>

        <Timeline />

        <Reasons
          content={content}
          setContent={setContent}
        />

        <section className="special-memory-section">
  <div className="section-head">
    <span className="eyebrow">One special memory</span>

    <h2>
      One Memory I'll Never Forget ❤️
    </h2>

    <p>
      Some moments disappear into time.
      Some become a part of your heart forever.
    </p>
  </div>

  <Glass className="featured featured-3d">

    <Love3DScene />

    <div className="featured-content">
      <span className="eyebrow">
        MY FAVOURITE MEMORY
      </span>

      <h2>
        That Day <span className="tiny-heart">♥</span>
      </h2>

      <p>
        [MARDHAL I LOVE YOU RAA..]
      </p>

      <div className="memory-line">
        <span />
        <small>
          A memory worth keeping forever
        </small>
        <span />
      </div>
    </div>

  </Glass>
</section>

        <section id="surprise">

          <div className="section-head">

            <span className="eyebrow">
              Something special
            </span>

            <h2>
              A Little Surprise 🎁
            </h2>

          </div>

          <Glass className="surprise">

            <Gift size={75} />

            <h2>
              Mardhal...
            </h2>

            <p>
              There's One More Surprise
              For You ❤️
            </p>

            <button
              className="btn gold"
              onClick={() =>
                setSurprise(!surprise)
              }
            >
              {surprise
                ? "❤️ Surprise Opened"
                : "Open Your Surprise ✨"}
            </button>

            {surprise && (
              <motion.div
                className="surprise-message"
                initial={{
                  opacity: 0,
                  y: 20
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
              >
                <h3>
                  {content.surprise}
                </h3>

                <p>
                  More memories are waiting
                  for you inside this little
                  world. ❤️
                </p>
              </motion.div>
            )}

          </Glass>

        </section>

        <section>

          <div className="section-head">

            <span className="eyebrow">
              The main event
            </span>

            <h2>
              Our Story, Like a Movie 🎬
            </h2>

            <p>
              Enter fullscreen and watch
              your memories unfold.
            </p>

          </div>

          <button
            className="btn center"
            onClick={() =>
              setCinematic(true)
            }
          >
            🎬 Watch Our Story
          </button>

        </section>

        <section className="final">

          <Glass className="final-card">

            <span className="eyebrow">
              The final chapter... for now
            </span>

            <h2>
              Happy 20th
              <br />
              Birthday,
              <br />
              <em>
                Mardhal ❤️
              </em>
            </h2>

            <div className="date">
              31 AUGUST 2026
            </div>

            <p>
              May your 20th year be filled
              with happiness, beautiful
              dreams, unforgettable moments
              and everything your heart wishes
              for. ✨
            </p>

            <p>
              Here's to more memories,
              more laughter, more beautiful
              moments and many more chapters
              of your story. ❤️
            </p>

            <strong>
              {content.signature}
            </strong>

            <button
              className="btn secondary center"
              onClick={() => {
                setIntro(true);

                window.scrollTo({
                  top: 0,
                  behavior: "smooth"
                });
              }}
            >
              ✨ Replay Our Story
            </button>

          </Glass>

        </section>

      </main>

      <footer>
        Made with ❤️ especially for
        Mardhal • 31 August 2026
      </footer>

      {cinematic && (
        <Cinematic
          media={media}
          onClose={() =>
            setCinematic(false)
          }
        />
      )}

      {admin && (
        <Admin
          content={content}
          setContent={setContent}
          media={media}
          setMedia={setMedia}
          onClose={() =>
            setAdmin(false)
          }
          saveMediaItem={saveMediaItem}
          removeMediaItem={removeMediaItem}
          saveContent={saveContent}
        />
      )}
    </>
  );
}