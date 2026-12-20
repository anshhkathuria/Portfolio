import React, { useState } from 'react';
import { Project } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface ProjectCardProps {
  project: Project;
}

const PROJECT_SNIPPETS: Record<string, { language: string; filename: string; code: string }> = {
  neevx: {
    language: 'javascript',
    filename: 'controllers/analyticsController.js',
    code: `// NeevX: Academic Performance & Attendance Aggregation Pipeline
router.get('/analytics/student/:studentId', verifyJWT, async (req, res) => {
  try {
    const report = await Enrollment.aggregate([
      { $match: { student: new Types.ObjectId(req.params.studentId) } },
      { $lookup: {
          from: 'assignments',
          localField: 'courseId',
          foreignField: 'courseId',
          as: 'assignments'
        }
      },
      { $project: {
          courseName: 1,
          totalTasks: { $size: '$assignments' },
          completionRate: { 
            $multiply: [
              { $divide: ['$completedTasks', { $max: [{ $size: '$assignments' }, 1] }] },
              100
            ]
          }
        }
      }
    ]);
    return res.status(200).json({ success: true, data: report });
  } catch (err) {
    return res.status(500).json({ error: 'Aggregation pipeline error' });
  }
});`
  },
  lostlink: {
    language: 'c',
    filename: 'src/similarity_engine.c',
    code: `// LostLink: Multi-Attribute Weighted Similarity Scoring Algorithm
float compute_item_similarity(const LostItem *lost, const FoundItem *found) {
    float score = 0.0f;
    
    // Categorical matches (15% each)
    if (strcasecmp(lost->type, found->type) == 0) score += 0.15f;
    if (strcasecmp(lost->color, found->color) == 0) score += 0.15f;
    if (strcasecmp(lost->location, found->location) == 0) score += 0.15f;
    
    // Distinct identifying marks & text overlap (25% weight)
    score += calculate_marks_overlap(lost->marks, found->marks) * 0.25f;
    
    // Minute-level temporal decay proximity (10% weight)
    long time_diff = labs(lost->timestamp_lost - found->timestamp_found);
    if (time_diff < 86400) {
        score += 0.10f * (1.0f - ((float)time_diff / 86400.0f));
    }
    
    // Material composition match (10% weight)
    if (strcasecmp(lost->material, found->material) == 0) score += 0.10f;
    
    return score * 100.0f; // Output confidence score: 0.0% to 100.0%
}`
  },
  golan: {
    language: 'javascript',
    filename: 'server/signaling.js',
    code: `// GoLAN: WebRTC P2P Mesh Signaling & Room Coordination
io.on('connection', (socket) => {
  socket.on('join-room', ({ roomId, userId }) => {
    socket.join(roomId);
    socket.to(roomId).emit('user-connected', userId);

    socket.on('signal', ({ targetId, signalData }) => {
      io.to(targetId).emit('peer-signal', {
        callerId: socket.id,
        signalData
      });
    });
  });
});`
  },
  'biometric-auth': {
    language: 'python',
    filename: 'auth_server/cv_pipeline.py',
    code: `# Biometric Authentication: Multi-Modal Feature Extraction & JWT Minting
def authenticate_and_generate_token(face_frame, user_uid):
    gray = cv2.cvtColor(face_frame, cv2.COLOR_BGR2GRAY)
    embeddings = feature_extractor.predict(np.expand_dims(gray, axis=0))
    confidence = svm_classifier.predict_proba(embeddings)[0][1]
    
    if confidence >= 0.92:
        payload = {"uid": user_uid, "role": "SERVER_ADMIN", "exp": time.time() + 3600}
        token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")
        return {"authorized": True, "token": token, "confidence": float(confidence)}
    return {"authorized": False, "confidence": float(confidence)}`
  }
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [showSnippet, setShowSnippet] = useState(false);
  const [copied, setCopied] = useState(false);

  const snippet = PROJECT_SNIPPETS[project.id];

  const handleCopy = () => {
    if (snippet) {
      navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <SpotlightCard accent="blue" className="group p-5 sm:p-6">
      <div className="flex flex-col justify-between h-full gap-5">
      <div className="flex flex-col gap-3.5">
        {/* Category Header */}
        {project.category && (
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#5eead4] bg-[#5eead4]/10 border border-[#5eead4]/25 rounded-full px-2.5 py-0.5">
              {project.category}
            </span>
            {snippet && (
              <button
                onClick={() => setShowSnippet(!showSnippet)}
                className="text-[11px] font-mono text-[#ABB2BF] hover:text-[#61AFEF] transition-colors cursor-pointer flex items-center gap-1"
              >
                <span>{showSnippet ? '[- Hide Code]' : '[<~> View Code]'}</span>
              </button>
            )}
          </div>
        )}

        {/* Thumbnail (if any) */}
        {project.image && !showSnippet && (
          <div className="rounded-lg border border-white/10 h-[170px] w-full overflow-hidden bg-[#1e2125]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>
        )}

        {/* Tech Stack List */}
        <div className="flex flex-wrap gap-1.5 text-[11px] text-[#61AFEF] font-mono">
          {project.tech.map((t, idx) => (
            <span key={idx} className="bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
              {t}
            </span>
          ))}
        </div>

        {/* Title & Description */}
        <div className="flex flex-col gap-2 pt-1">
          <h3 className="text-[20px] font-semibold text-white group-hover:text-[#61AFEF] transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Highlights Preview */}
        {project.highlights && project.highlights.length > 0 && !showSnippet && (
          <ul className="flex flex-col gap-1.5 text-[13px] text-[#ABB2BF]/90 pt-2 border-t border-white/10">
            {project.highlights.slice(0, 2).map((h, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#61AFEF] font-bold">&gt;</span>
                <span className="leading-snug line-clamp-2">{h}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Code Snippet Expansion */}
        {showSnippet && snippet && (
          <div className="mt-2 rounded-lg border border-[#61AFEF]/40 bg-[#080b12] p-3 text-[12px] font-mono flex flex-col gap-2 animate-fade-in">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5 text-[11px] text-[#ABB2BF]">
              <span className="text-[#98C379] font-bold">file: {snippet.filename}</span>
              <button
                onClick={handleCopy}
                className="text-[#61AFEF] hover:text-white px-2 py-0.5 rounded border border-[#61AFEF]/50 cursor-pointer"
              >
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <pre className="overflow-x-auto text-[#ABB2BF] p-1 font-mono text-[11px] leading-relaxed max-h-[220px]">
              <code>{snippet.code}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Action Links */}
      <div className="pt-3 border-t border-white/10 flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2 items-center">
          {project.links && project.links.map((link, idx) => {
            const isPrimary = idx === 0;
            return (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`px-3.5 py-1.5 rounded-lg text-[13px] font-mono transition-colors inline-flex items-center gap-1 ${
                  isPrimary
                    ? 'border border-[#61AFEF]/60 bg-[#61AFEF]/10 text-white hover:bg-[#61AFEF]/25'
                    : 'border border-white/15 text-[#ABB2BF] hover:border-white/50 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
      </div>
    </SpotlightCard>
  );
};
