"use client"
import React, { useState } from 'react';
import { ChevronRight, Book, Music, Video, Mic, Heart, ArrowLeft, ExternalLink, Download, Phone, Mail, MapPin, Globe, Users, Clock } from 'lucide-react';

const FaithResourcesWebsite = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('');

  // Sample resource data with image placeholders
  const resources = {
    music: {
      german: {
        'young': [
          { 
            title: 'Kinder Lobpreis Mix', 
            artist: 'Verschiedene Künstler', 
            type: 'playlist', 
            link: '/music/german-young-playlist.mp3',
            image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&auto=format',
            description: 'Eine fröhliche Sammlung von Liedern für junge Gläubige'
          },
          { 
            title: 'Jesus liebt die Kinder', 
            artist: 'Bibellieder', 
            type: 'song', 
            link: '/music/jesus-liebt-kinder.mp3',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format',
            description: 'Ein klassisches Kinderlied über Gottes Liebe'
          },
          { 
            title: 'Gott ist gut', 
            artist: 'Kinderchoir', 
            type: 'song', 
            link: '/music/gott-ist-gut.mp3',
            image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop&auto=format',
            description: 'Ein lebendiges Lied über Gottes Güte'
          }
        ],
        'teen': [
          { 
            title: 'Jugend Worship Mix', 
            artist: 'Outbreakband', 
            type: 'playlist', 
            link: 'https://spotify.com/playlist/teen-german',
            image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&auto=format',
            description: 'Moderne Worship-Musik für Jugendliche'
          },
          { 
            title: 'Näher zu Dir', 
            artist: 'Worship Central', 
            type: 'song', 
            link: '/music/naeher-zu-dir.mp3',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format',
            description: 'Ein berührender Song über die Nähe zu Gott'
          },
          { 
            title: 'Herr, Du bist König', 
            artist: 'Jugendchor', 
            type: 'song', 
            link: '/music/herr-du-bist-koenig.mp3',
            image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop&auto=format',
            description: 'Ein kraftvoller Lobpreissong'
          }
        ],
        'adult': [
          { 
            title: 'Erwachsenen Lobpreis', 
            artist: 'Feiert Jesus', 
            type: 'playlist', 
            link: 'https://spotify.com/playlist/adult-german',
            image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&auto=format',
            description: 'Tiefe Worship-Lieder für Erwachsene'
          },
          { 
            title: 'Großer Gott', 
            artist: 'Albert Frey', 
            type: 'song', 
            link: '/music/grosser-gott.mp3',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format',
            description: 'Ein klassischer Lobpreissong'
          },
          { 
            title: 'Von guten Mächten', 
            artist: 'Traditionell', 
            type: 'song', 
            link: '/music/von-guten-maechten.mp3',
            image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop&auto=format',
            description: 'Ein tröstliches traditionelles Lied'
          }
        ]
      },
      english: {
        'young': [
          { 
            title: 'Kids Worship Playlist', 
            artist: 'Various Artists', 
            type: 'playlist', 
            link: '/music/english-kids-playlist.mp3',
            image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&auto=format',
            description: 'Fun and engaging worship songs for children'
          },
          { 
            title: 'Jesus Loves Me', 
            artist: 'Kids Choir', 
            type: 'song', 
            link: '/music/jesus-loves-me.mp3',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format',
            description: 'A classic children\'s song about God\'s love'
          },
          { 
            title: 'Amazing Grace (Kids)', 
            artist: 'Children\'s Choir', 
            type: 'song', 
            link: '/music/amazing-grace-kids.mp3',
            image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop&auto=format',
            description: 'A beautiful rendition for young hearts'
          }
        ],
        'teen': [
          { 
            title: 'Youth Worship Mix', 
            artist: 'Hillsong Young & Free', 
            type: 'playlist', 
            link: 'https://spotify.com/playlist/teen-english',
            image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&auto=format',
            description: 'Contemporary worship for teenagers'
          },
          { 
            title: 'What A Beautiful Name', 
            artist: 'Hillsong Worship', 
            type: 'song', 
            link: '/music/beautiful-name.mp3',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format',
            description: 'A powerful worship anthem'
          },
          { 
            title: 'Oceans', 
            artist: 'Hillsong United', 
            type: 'song', 
            link: '/music/oceans.mp3',
            image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop&auto=format',
            description: 'A song about faith and trust'
          }
        ],
        'adult': [
          { 
            title: 'Contemporary Worship', 
            artist: 'Various Artists', 
            type: 'playlist', 
            link: 'https://spotify.com/playlist/adult-english',
            image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&auto=format',
            description: 'Deep worship music for spiritual growth'
          },
          { 
            title: 'How Great Thou Art', 
            artist: 'Chris Tomlin', 
            type: 'song', 
            link: '/music/how-great-thou-art.mp3',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format',
            description: 'A timeless hymn of praise'
          },
          { 
            title: 'Amazing Grace', 
            artist: 'John Newton', 
            type: 'song', 
            link: '/music/amazing-grace.mp3',
            image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop&auto=format',
            description: 'The classic hymn of grace and redemption'
          }
        ]
      }
    },
    books: {
      german: {
        'young': [
          { 
            title: 'Meine erste Bibel', 
            author: 'Lloyd Jones', 
            type: 'pdf', 
            link: '/books/meine-erste-bibel.pdf',
            image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format',
            description: 'Eine kindgerechte Einführung in die Bibel'
          },
          { 
            title: 'Jesus und ich', 
            author: 'Kinderbuchverlag', 
            type: 'pdf', 
            link: '/books/jesus-und-ich.pdf',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
            description: 'Geschichten über die Freundschaft mit Jesus'
          },
          { 
            title: 'Geschichten vom lieben Gott', 
            author: 'Marie Schmidt', 
            type: 'pdf', 
            link: '/books/geschichten-lieber-gott.pdf',
            image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
            description: 'Wundervolle Geschichten für junge Leser'
          }
        ],
        'teen': [
          { 
            title: 'Jugend mit Jesus', 
            author: 'Thomas Weber', 
            type: 'pdf', 
            link: '/books/jugend-mit-jesus.pdf',
            image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format',
            description: 'Ein Leitfaden für junge Christen'
          },
          { 
            title: 'Fragen des Glaubens', 
            author: 'Michael Jung', 
            type: 'external', 
            link: 'https://example.com/fragen-glauben',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
            description: 'Antworten auf wichtige Glaubensfragen'
          },
          { 
            title: 'Der Weg ins Leben', 
            author: 'Sarah Klein', 
            type: 'pdf', 
            link: '/books/weg-ins-leben.pdf',
            image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
            description: 'Praktische Tipps für das christliche Leben'
          }
        ],
        'adult': [
          { 
            title: 'Grundlagen des Glaubens', 
            author: 'Dr. Peter Müller', 
            type: 'pdf', 
            link: '/books/grundlagen-glauben.pdf',
            image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format',
            description: 'Tiefe theologische Grundlagen verstehen'
          },
          { 
            title: 'Leben als Christ', 
            author: 'Johannes Hartmann', 
            type: 'external', 
            link: 'https://example.com/leben-als-christ',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
            description: 'Praktische Anleitung für den Alltag'
          },
          { 
            title: 'Gebet und Meditation', 
            author: 'Anna Fischer', 
            type: 'pdf', 
            link: '/books/gebet-meditation.pdf',
            image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
            description: 'Vertiefung der spirituellen Praxis'
          }
        ]
      },
      english: {
        'young': [
          { 
            title: 'My First Bible', 
            author: 'Children\'s Ministry', 
            type: 'pdf', 
            link: '/books/my-first-bible.pdf',
            image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format',
            description: 'A child-friendly introduction to the Bible'
          },
          { 
            title: 'Jesus and Me', 
            author: 'Kids Publishing', 
            type: 'pdf', 
            link: '/books/jesus-and-me.pdf',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
            description: 'Stories about friendship with Jesus'
          },
          { 
            title: 'Stories of Faith', 
            author: 'Mary Johnson', 
            type: 'pdf', 
            link: '/books/stories-of-faith.pdf',
            image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
            description: 'Inspiring stories for young hearts'
          }
        ],
        'teen': [
          { 
            title: 'Youth and Faith', 
            author: 'John Smith', 
            type: 'pdf', 
            link: '/books/youth-and-faith.pdf',
            image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format',
            description: 'A guide for young Christians'
          },
          { 
            title: 'Questions About God', 
            author: 'Sarah Wilson', 
            type: 'external', 
            link: 'https://example.com/questions-about-god',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
            description: 'Answers to important faith questions'
          },
          { 
            title: 'Walking with Jesus', 
            author: 'Mike Brown', 
            type: 'pdf', 
            link: '/books/walking-with-jesus.pdf',
            image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
            description: 'Practical tips for Christian living'
          }
        ],
        'adult': [
          { 
            title: 'Fundamentals of Faith', 
            author: 'Dr. Robert Taylor', 
            type: 'pdf', 
            link: '/books/fundamentals-faith.pdf',
            image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format',
            description: 'Understanding deep theological foundations'
          },
          { 
            title: 'Christian Living', 
            author: 'Elizabeth Davis', 
            type: 'external', 
            link: 'https://example.com/christian-living',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
            description: 'Practical guidance for daily life'
          },
          { 
            title: 'Prayer and Devotion', 
            author: 'James Miller', 
            type: 'pdf', 
            link: '/books/prayer-devotion.pdf',
            image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
            description: 'Deepening your spiritual practice'
          }
        ]
      }
    },
    videos: {
      german: {
        'young': [
          { 
            title: 'Geschichten aus der Bibel', 
            channel: 'Kinderkanal', 
            duration: '15 min', 
            link: 'https://youtube.com/watch?v=german-kids1',
            image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=300&fit=crop&auto=format',
            description: 'Animierte Bibelgeschichten für Kinder'
          },
          { 
            title: 'Jesus und die Kinder', 
            channel: 'Biblische Geschichten', 
            duration: '12 min', 
            link: 'https://youtube.com/watch?v=german-kids2',
            image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop&auto=format',
            description: 'Die Geschichte von Jesus und den Kindern'
          }
        ],
        'teen': [
          { 
            title: 'Glaube für Jugendliche', 
            channel: 'Youth Channel', 
            duration: '25 min', 
            link: 'https://youtube.com/watch?v=german-teen1',
            image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=300&fit=crop&auto=format',
            description: 'Moderne Ansätze zum Glauben für Teens'
          },
          { 
            title: 'Leben als junger Christ', 
            channel: 'Teenage Faith', 
            duration: '30 min', 
            link: 'https://youtube.com/watch?v=german-teen2',
            image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop&auto=format',
            description: 'Praktische Tipps für junge Gläubige'
          }
        ],
        'adult': [
          { 
            title: 'Grundlagen des Christentums', 
            channel: 'Glaubenskanal', 
            duration: '45 min', 
            link: 'https://youtube.com/watch?v=german-adult1',
            image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=300&fit=crop&auto=format',
            description: 'Tiefe Einblicke in den christlichen Glauben'
          },
          { 
            title: 'Taufe und Nachfolge', 
            channel: 'Gemeindeleben', 
            duration: '40 min', 
            link: 'https://youtube.com/watch?v=german-adult2',
            image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop&auto=format',
            description: 'Die Bedeutung der Taufe verstehen'
          }
        ]
      },
      english: {
        'young': [
          { 
            title: 'Bible Stories for Kids', 
            channel: 'Kids Channel', 
            duration: '15 min', 
            link: 'https://youtube.com/watch?v=english-kids1',
            image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=300&fit=crop&auto=format',
            description: 'Animated Bible stories for children'
          },
          { 
            title: 'Jesus Loves Children', 
            channel: 'Bible Stories', 
            duration: '12 min', 
            link: 'https://youtube.com/watch?v=english-kids2',
            image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop&auto=format',
            description: 'The story of Jesus and the children'
          }
        ],
        'teen': [
          { 
            title: 'Faith for Teenagers', 
            channel: 'Youth Ministry', 
            duration: '25 min', 
            link: 'https://youtube.com/watch?v=english-teen1',
            image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=300&fit=crop&auto=format',
            description: 'Modern approaches to faith for teens'
          },
          { 
            title: 'Living as a Young Christian', 
            channel: 'Teen Faith', 
            duration: '30 min', 
            link: 'https://youtube.com/watch?v=english-teen2',
            image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop&auto=format',
            description: 'Practical tips for young believers'
          }
        ],
        'adult': [
          { 
            title: 'Foundations of Christianity', 
            channel: 'Faith Channel', 
            duration: '45 min', 
            link: 'https://youtube.com/watch?v=english-adult1',
            image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=300&fit=crop&auto=format',
            description: 'Deep insights into Christian faith'
          },
          { 
            title: 'Baptism and Discipleship', 
            channel: 'Church Life', 
            duration: '40 min', 
            link: 'https://youtube.com/watch?v=english-adult2',
            image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop&auto=format',
            description: 'Understanding the meaning of baptism'
          }
        ]
      }
    },
    sermons: {
      german: [
        { 
          title: 'Willkommen im Glauben', 
          pastor: 'Pastor Schmidt', 
          duration: '35 min', 
          link: 'https://example.com/sermon-german1',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
          description: 'Eine einladende Botschaft für neue Gläubige'
        },
        { 
          title: 'Die ersten Schritte', 
          pastor: 'Pastor Weber', 
          duration: '40 min', 
          link: 'https://example.com/sermon-german2',
          image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format',
          description: 'Wie man die ersten Schritte im Glauben geht'
        },
        { 
          title: 'Leben in Gemeinschaft', 
          pastor: 'Pastor Klein', 
          duration: '38 min', 
          link: 'https://example.com/sermon-german3',
          image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
          description: 'Die Wichtigkeit der christlichen Gemeinschaft'
        }
      ],
      english: [
        { 
          title: 'Welcome to Faith', 
          pastor: 'Pastor Johnson', 
          duration: '35 min', 
          link: 'https://example.com/sermon-english1',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
          description: 'A welcoming message for new believers'
        },
        { 
          title: 'First Steps in Faith', 
          pastor: 'Pastor Smith', 
          duration: '40 min', 
          link: 'https://example.com/sermon-english2',
          image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format',
          description: 'How to take your first steps in faith'
        },
        { 
          title: 'Living in Community', 
          pastor: 'Pastor Brown', 
          duration: '38 min', 
          link: 'https://example.com/sermon-english3',
          image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
          description: 'The importance of Christian fellowship'
        }
      ]
    }
  };

  const ageGroups = [
    { id: 'young', label: selectedLanguage === 'german' ? 'Kinder (9-15)' : 'Children (9-15)', range: '9-15' },
    { id: 'teen', label: selectedLanguage === 'german' ? 'Jugendliche (15-19)' : 'Teenagers (15-19)', range: '15-19' },
    { id: 'adult', label: selectedLanguage === 'german' ? 'Erwachsene (19+)' : 'Adults (19+)', range: '19+' }
  ];

  const contacts = {
    german: {
      general: {
        phone: '+49 123 456 7890',
        email: 'kontakt@christembassy.de',
        address: 'Hauptstraße 123, 12345 Berlin, Deutschland'
      },
      locations: [
        { city: 'Berlin', phone: '+49 30 1234567', email: 'berlin@christembassy.de' },
        { city: 'München', phone: '+49 89 1234567', email: 'muenchen@christembassy.de' },
        { city: 'Hamburg', phone: '+49 40 1234567', email: 'hamburg@christembassy.de' },
        { city: 'Frankfurt', phone: '+49 69 1234567', email: 'frankfurt@christembassy.de' }
      ]
    },
    english: {
      general: {
        phone: '+1 555 123 4567',
        email: 'contact@christembassy.org',
        address: '123 Main Street, Anytown, USA 12345'
      },
      locations: [
        { city: 'New York', phone: '+1 212 555 0123', email: 'newyork@christembassy.org' },
        { city: 'Los Angeles', phone: '+1 310 555 0123', email: 'losangeles@christembassy.org' },
        { city: 'Chicago', phone: '+1 312 555 0123', email: 'chicago@christembassy.org' },
        { city: 'Houston', phone: '+1 713 555 0123', email: 'houston@christembassy.org' }
      ]
    }
  };

  const getCurrentResources = (category) => {
    if (category === 'sermons') {
      return resources[category][selectedLanguage] || [];
    }
    return resources[category][selectedLanguage]?.[selectedAgeGroup] || [];
  };

  const ResourceCard = ({ resource, category }) => {
    const isExternal = resource.link?.startsWith('http');
    const isPDF = resource.type === 'pdf' || resource.link?.endsWith('.pdf');
    const isAudio = resource.link?.endsWith('.mp3');

    return (
      <div className="bg-white border border-gray-200 hover:border-black transition-all duration-300 transform hover:scale-105 hover:shadow-lg overflow-hidden group">
        {/* Resource Image */}
        <div className="relative h-48 sm:h-56 overflow-hidden">
          <img 
            src={resource.image} 
            alt={resource.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format';
            }}
          />
          <div className="absolute top-4 right-4 bg-white bg-opacity-90 p-2 rounded-full">
            {category === 'music' && <Music className="w-4 h-4 text-gray-700" />}
            {category === 'books' && <Book className="w-4 h-4 text-gray-700" />}
            {category === 'videos' && <Video className="w-4 h-4 text-gray-700" />}
            {category === 'sermons' && <Mic className="w-4 h-4 text-gray-700" />}
          </div>
          {resource.duration && (
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {resource.duration}
            </div>
          )}
        </div>
        
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-medium text-black text-lg leading-tight pr-4">{resource.title}</h3>
            <div className="flex-shrink-0">
              {isExternal && <ExternalLink className="w-5 h-5 text-gray-600" />}
              {isPDF && <Download className="w-5 h-5 text-gray-600" />}
            </div>
          </div>
          
          <div className="space-y-1 mb-3">
            {resource.author && (
              <p className="text-gray-600 text-sm">by {resource.author}</p>
            )}
            {resource.artist && (
              <p className="text-gray-600 text-sm">by {resource.artist}</p>
            )}
            {resource.channel && (
              <p className="text-gray-600 text-sm">{resource.channel}</p>
            )}
            {resource.pastor && (
              <p className="text-gray-600 text-sm">{resource.pastor}</p>
            )}
          </div>
          
          {resource.description && (
            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{resource.description}</p>
          )}
          
          <button 
            onClick={() => window.open(resource.link, '_blank')}
            className="w-full bg-black text-white py-3 px-4 text-sm font-medium hover:bg-gray-800 transition-colors duration-200 uppercase tracking-wide"
          >
            {isExternal ? (selectedLanguage === 'german' ? 'Öffnen' : 'Open') : 
             isPDF ? (selectedLanguage === 'german' ? 'Herunterladen' : 'Download') :
             isAudio ? (selectedLanguage === 'german' ? 'Anhören' : 'Listen') :
             (selectedLanguage === 'german' ? 'Ansehen' : 'Watch')}
          </button>
        </div>
      </div>
    );
  };

  const WelcomeScreen = () => (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full text-center">
        <div className="mb-8 sm:mb-12">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-black mx-auto mb-6 sm:mb-8 flex items-center justify-center">
            <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-light text-black mb-4 tracking-wide">FAITH RESOURCES</h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed px-4">Your journey of faith starts here. Find resources tailored just for you.</p>
        </div>
        
        <button
          onClick={() => setCurrentStep('language')}
          className="w-full bg-black text-white py-3 sm:py-4 px-6 sm:px-8 text-sm font-medium hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center uppercase tracking-widest"
        >
          Get Started <ChevronRight className="ml-3 w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const LanguageSelection = () => (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full">
        <button 
          onClick={() => setCurrentStep('welcome')}
          className="mb-6 sm:mb-8 text-gray-600 hover:text-black flex items-center text-sm uppercase tracking-wide transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        
        <div className="mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-light text-black mb-3 tracking-wide">CHOOSE LANGUAGE</h2>
          <p className="text-gray-600 text-base sm:text-lg">Wählen Sie Ihre Sprache</p>
        </div>
        
        <div className="space-y-4">
          <button
            onClick={() => {
              setSelectedLanguage('english');
              setCurrentStep('ageGroup');
            }}
            className="w-full bg-white border border-gray-200 py-4 sm:py-6 px-6 sm:px-8 font-medium hover:border-black hover:bg-gray-50 transition-all duration-200 text-left group"
          >
            <div className="flex justify-between items-center">
              <span className="text-lg sm:text-xl text-black">🇺🇸 ENGLISH</span>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors duration-200" />
            </div>
          </button>
          
          <button
            onClick={() => {
              setSelectedLanguage('german');
              setCurrentStep('ageGroup');
            }}
            className="w-full bg-white border border-gray-200 py-4 sm:py-6 px-6 sm:px-8 font-medium hover:border-black hover:bg-gray-50 transition-all duration-200 text-left group"
          >
            <div className="flex justify-between items-center">
              <span className="text-lg sm:text-xl text-black">🇩🇪 DEUTSCH</span>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors duration-200" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );

  const AgeGroupSelection = () => (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full">
        <button 
          onClick={() => setCurrentStep('language')}
          className="mb-6 sm:mb-8 text-gray-600 hover:text-black flex items-center text-sm uppercase tracking-wide transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> 
          {selectedLanguage === 'german' ? 'Zurück' : 'Back'}
        </button>
        
        <div className="mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-light text-black mb-3 tracking-wide">
            {selectedLanguage === 'german' ? 'ALTER WÄHLEN' : 'CHOOSE AGE'}
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            {selectedLanguage === 'german' ? 
              'Wir personalisieren die Ressourcen für Sie' : 
              'We\'ll personalize resources for you'}
          </p>
        </div>
        
        <div className="space-y-4">
          {ageGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => {
                setSelectedAgeGroup(group.id);
                setCurrentStep('resources');
              }}
              className="w-full bg-white border border-gray-200 py-4 sm:py-6 px-6 sm:px-8 font-medium hover:border-black hover:bg-gray-50 transition-all duration-200 text-left group"
            >
              <div className="flex justify-between items-center">
                <span className="text-lg sm:text-xl text-black">{group.label.toUpperCase()}</span>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors duration-200" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const ContactScreen = () => {
    const currentContacts = contacts[selectedLanguage];

    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button 
                  onClick={() => setCurrentStep('resources')}
                  className="mr-6 sm:mr-8 text-gray-600 hover:text-black flex items-center text-sm uppercase tracking-wide transition-colors duration-200"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {selectedLanguage === 'german' ? 'Zurück' : 'Back'}
                </button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-light text-black tracking-wide mb-1">
                    {selectedLanguage === 'german' ? 'KONTAKT' : 'CONTACT'}
                  </h1>
                  <p className="text-gray-600 text-xs sm:text-sm uppercase tracking-wide">
                    {selectedLanguage === 'german' ? 'Finden Sie eine Gemeinde in Ihrer Nähe' : 'Find a church near you'}
                  </p>
                </div>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-black flex items-center justify-center">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* General Contact Info */}
          <div className="mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-light text-black mb-6 sm:mb-8 tracking-wide">
              {selectedLanguage === 'german' ? 'ALLGEMEINE KONTAKTINFORMATIONEN' : 'GENERAL CONTACT INFORMATION'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-white border border-gray-200 p-6 sm:p-8 hover:border-black transition-colors duration-200">
                <div className="flex items-center mb-4">
                  <Phone className="w-6 h-6 text-black mr-3" />
                  <h3 className="font-medium text-black uppercase tracking-wide">
                    {selectedLanguage === 'german' ? 'Telefon' : 'Phone'}
                  </h3>
                </div>
                <p className="text-gray-600">{currentContacts.general.phone}</p>
              </div>
              
              <div className="bg-white border border-gray-200 p-6 sm:p-8 hover:border-black transition-colors duration-200">
                <div className="flex items-center mb-4">
                  <Mail className="w-6 h-6 text-black mr-3" />
                  <h3 className="font-medium text-black uppercase tracking-wide">Email</h3>
                </div>
                <p className="text-gray-600">{currentContacts.general.email}</p>
              </div>
              
              <div className="bg-white border border-gray-200 p-6 sm:p-8 hover:border-black transition-colors duration-200">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-black mr-3" />
                  <h3 className="font-medium text-black uppercase tracking-wide">
                    {selectedLanguage === 'german' ? 'Adresse' : 'Address'}
                  </h3>
                </div>
                <p className="text-gray-600">{currentContacts.general.address}</p>
              </div>
            </div>
          </div>

          {/* Local Churches */}
          <div className="mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-light text-black mb-6 sm:mb-8 tracking-wide">
              {selectedLanguage === 'german' ? 'CHRIST EMBASSY STANDORTE' : 'CHRIST EMBASSY LOCATIONS'}
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {currentContacts.locations.map((location, index) => (
                <div key={index} className="bg-white border border-gray-200 p-6 hover:border-black transition-all duration-200 transform hover:scale-105">
                  <div className="flex items-center mb-4">
                    <Users className="w-6 h-6 text-black mr-3" />
                    <h3 className="font-medium text-black uppercase tracking-wide">{location.city}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      {location.phone}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="w-4 h-4 mr-2" />
                      {location.email}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Online Resources */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-light text-black mb-6 sm:mb-8 tracking-wide">
              {selectedLanguage === 'german' ? 'ONLINE RESSOURCEN' : 'ONLINE RESOURCES'}
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-white border border-gray-200 p-6 sm:p-8 hover:border-black transition-all duration-200 transform hover:scale-105">
                <div className="flex items-center mb-4">
                  <Globe className="w-6 h-6 text-black mr-3" />
                  <h3 className="font-medium text-black uppercase tracking-wide">Website</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  {selectedLanguage === 'german' ? 
                    'Besuchen Sie unsere Hauptwebsite für weitere Informationen' :
                    'Visit our main website for more information'}
                </p>
                <button 
                  onClick={() => window.open('https://www.christembassy.org', '_blank')}
                  className="w-full bg-black text-white py-3 px-4 text-sm font-medium hover:bg-gray-800 transition-colors duration-200 uppercase tracking-wide flex items-center justify-center"
                >
                  {selectedLanguage === 'german' ? 'Besuchen' : 'Visit'}
                  <ExternalLink className="ml-2 w-4 h-4" />
                </button>
              </div>

              <div className="bg-white border border-gray-200 p-6 sm:p-8 hover:border-black transition-all duration-200 transform hover:scale-105">
                <div className="flex items-center mb-4">
                  <Video className="w-6 h-6 text-black mr-3" />
                  <h3 className="font-medium text-black uppercase tracking-wide">
                    {selectedLanguage === 'german' ? 'Live Streams' : 'Live Streams'}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">
                  {selectedLanguage === 'german' ? 
                    'Schauen Sie sich unsere Gottesdienste live an' :
                    'Watch our services live online'}
                </p>
                <button 
                  onClick={() => window.open('https://www.youtube.com/christembassy', '_blank')}
                  className="w-full bg-black text-white py-3 px-4 text-sm font-medium hover:bg-gray-800 transition-colors duration-200 uppercase tracking-wide flex items-center justify-center"
                >
                  {selectedLanguage === 'german' ? 'Ansehen' : 'Watch'}
                  <ExternalLink className="ml-2 w-4 h-4" />
                </button>
              </div>

              <div className="bg-white border border-gray-200 p-6 sm:p-8 hover:border-black transition-all duration-200 transform hover:scale-105">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-black mr-3" />
                  <h3 className="font-medium text-black uppercase tracking-wide">
                    {selectedLanguage === 'german' ? 'Gemeinde Finden' : 'Find Church'}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">
                  {selectedLanguage === 'german' ? 
                    'Nutzen Sie unseren Standort-Finder' :
                    'Use our church locator tool'}
                </p>
                <button 
                  onClick={() => window.open('https://www.christembassy.org/locations', '_blank')}
                  className="w-full bg-black text-white py-3 px-4 text-sm font-medium hover:bg-gray-800 transition-colors duration-200 uppercase tracking-wide flex items-center justify-center"
                >
                  {selectedLanguage === 'german' ? 'Finden' : 'Find'}
                  <ExternalLink className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ResourcesScreen = () => {
    const [activeCategory, setActiveCategory] = useState('music');

    const categories = [
      { id: 'music', icon: Music, label: selectedLanguage === 'german' ? 'Musik' : 'Music' },
      { id: 'books', icon: Book, label: selectedLanguage === 'german' ? 'Bücher' : 'Books' },
      { id: 'videos', icon: Video, label: selectedLanguage === 'german' ? 'Videos' : 'Videos' },
      { id: 'sermons', icon: Mic, label: selectedLanguage === 'german' ? 'Predigten' : 'Sermons' }
    ];

    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center">
                <button 
                  onClick={() => setCurrentStep('ageGroup')}
                  className="mr-6 sm:mr-8 text-gray-600 hover:text-black flex items-center text-sm uppercase tracking-wide transition-colors duration-200"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {selectedLanguage === 'german' ? 'Zurück' : 'Back'}
                </button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-light text-black tracking-wide mb-1">
                    {selectedLanguage === 'german' ? 'GLAUBENSRESSOURCEN' : 'FAITH RESOURCES'}
                  </h1>
                  <p className="text-gray-600 text-xs sm:text-sm uppercase tracking-wide">
                    {selectedLanguage === 'german' ? 'Deutsch' : 'English'} • {ageGroups.find(g => g.id === selectedAgeGroup)?.range}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setCurrentStep('contact')}
                  className="text-gray-600 hover:text-black text-sm uppercase tracking-wide transition-colors duration-200"
                >
                  {selectedLanguage === 'german' ? 'Kontakt' : 'Contact'}
                </button>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-black flex items-center justify-center">
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="border-b border-gray-200 overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <nav className="flex min-w-max sm:min-w-0">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`py-4 sm:py-6 px-4 sm:px-8 border-b-2 font-medium text-sm flex items-center transition-all duration-200 uppercase tracking-wider whitespace-nowrap ${
                    activeCategory === category.id
                      ? 'border-black text-black'
                      : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300'
                  }`}
                >
                  <category.icon className="w-4 h-4 mr-2 sm:mr-3" />
                  {category.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-light text-black mb-4 tracking-wide">
              {categories.find(c => c.id === activeCategory)?.label.toUpperCase()}
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl">
              {selectedLanguage === 'german' ? 
                'Entdecken Sie handverlesene Ressourcen für Ihre Glaubensreise' :
                'Discover curated resources for your faith journey'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {getCurrentResources(activeCategory).map((resource, index) => (
              <ResourceCard 
                key={index} 
                resource={resource} 
                category={activeCategory}
              />
            ))}
          </div>

          {getCurrentResources(activeCategory).length === 0 && (
            <div className="text-center py-16 sm:py-20">
              <p className="text-gray-400 text-base sm:text-lg uppercase tracking-wide">
                {selectedLanguage === 'german' ? 
                  'Keine Ressourcen verfügbar' : 
                  'No resources available'}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="font-sans antialiased">
      {currentStep === 'welcome' && <WelcomeScreen />}
      {currentStep === 'language' && <LanguageSelection />}
      {currentStep === 'ageGroup' && <AgeGroupSelection />}
      {currentStep === 'resources' && <ResourcesScreen />}
      {currentStep === 'contact' && <ContactScreen />}
      
      {/* Custom styles for responsive design */}
      <style jsx global>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        @media (max-width: 640px) {
          .min-w-max {
            min-width: max-content;
          }
        }
      `}</style>
    </div>
  );
};

export default FaithResourcesWebsite;