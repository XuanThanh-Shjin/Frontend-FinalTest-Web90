import { useState, useEffect } from 'react';
import { Plus, Eye, ChevronLeft, ChevronRight, X, Upload } from 'lucide-react';
import './Home.css';
import { getTeachers, createTeacher } from '../services/teacherService';
import { getTeacherPositions, createTeacherPosition } from '../services/teacherPositionService';

const Home = () => {
  const [activeTab, setActiveTab] = useState('teachers');
  const [teachers, setTeachers] = useState([]);
  const [positions, setPositions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showTeacherDrawer, setShowTeacherDrawer] = useState(false);
  const [showPositionDrawer, setShowPositionDrawer] = useState(false);

  const [teacherForm, setTeacherForm] = useState({
    name: '',
    birthDate: '',
    phone: '',
    email: '',
    citizenId: '',
    address: '',
    positionId: '',
    degree: '',
    school: '',
    major: '',
    year: ''
  });

  const [positionForm, setPositionForm] = useState({
    code: '',
    name: '',
    description: '',
    status: 'active'
  });

  const fetchTeachersData = async (page) => {
    try {
      const response = await getTeachers(page);
      setTeachers(response.data.data);
      setTotalPages(response.data.totalPages);
      setCurrentPage(response.data.currentPage);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchPositionsData = async () => {
    try {
      const response = await getTeacherPositions();
      setPositions(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTeachersData(currentPage);
    fetchPositionsData();
  }, [currentPage]);

  const handleCreateTeacher = async () => {
    try {
      const newTeacherData = {
        name: teacherForm.name,
        email: teacherForm.email,
        phoneNumber: teacherForm.phone,
        address: teacherForm.address,
        identity: teacherForm.citizenId,
        dob: teacherForm.birthDate,
        teacherPositionsId: [positions.find(p => p.code === teacherForm.positionId)?._id],
        degrees: [{
          type: teacherForm.degree,
          school: teacherForm.school,
          major: teacherForm.major,
          year: teacherForm.year
        }]
      };
      await createTeacher(newTeacherData);
      setShowTeacherDrawer(false);
      fetchTeachersData(currentPage);
      alert('Tạo giáo viên thành công!'); 
    } catch (error) {
      console.log(error);
      alert('Lỗi khi tạo giáo viên');
    }
  };

  const handleCreatePosition = async () => {
    try {
      const newPositionData = {
        code: positionForm.code,
        name: positionForm.name,
        des: positionForm.description,
        isActive: positionForm.status === 'active',
      };
      await createTeacherPosition(newPositionData);
      setShowPositionDrawer(false);
      fetchPositionsData(); 
      alert('Tạo vị trí công tác thành công!');
    } catch (error) {
      console.log(error);
      alert('Lỗi khi tạo vị trí công tác');
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Quản lý giáo viên</h1>
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'teachers' ? 'active' : ''}`}
            onClick={() => setActiveTab('teachers')}
          >
            Giáo viên
          </button>
          <button
            className={`tab-btn ${activeTab === 'positions' ? 'active' : ''}`}
            onClick={() => setActiveTab('positions')}
          >
            Vị trí công tác
          </button>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'teachers' && (
          <div className="card">
            <div className="card-header">
              <h2>Giao diện danh sách</h2>
              <button className="btn-primary" onClick={() => setShowTeacherDrawer(true)}>
                <Plus size={16} />
                <span>Tạo mới</span>
              </button>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Mã</th>
                    <th>Giáo viên</th>
                    <th>Trình độ (cao nhất)</th>
                    <th>Bộ môn</th>
                    <th>TT Công tác</th>
                    <th>Địa chỉ</th>
                    <th>Trạng thái</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map((teacher, idx) => (
                    <tr key={idx}>
                      <td>{teacher.code}</td>
                      <td>
                        <div className="teacher-info">
                          <img
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(teacher.name)}&background=random`}
                            alt=""
                            className="avatar"
                          />
                          <div className="teacher-details">
                            <div className="teacher-name">{teacher.name}</div>
                            <div className="teacher-contact">{teacher.email}</div>
                            <div className="teacher-contact">{teacher.phoneNumber}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div>{teacher.education[0]?.level}</div>
                        {/* <div className="teacher-contact">{teacher.education[0]?.major}</div> */}
                      </td>
                      <td>{teacher.education[0]?.major || 'N/A'}</td>
                      <td>{teacher.positions.join(', ')}</td>
                      <td>{teacher.address}</td>
                      <td><span className="badge">{teacher.isActive ? 'Đang công tác' : 'Ngừng công tác'}</span></td>
                      <td>
                        <button className="btn-icon">
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <div className="pagination-info">Tổng: {teachers.length}</div>
              <div className="pagination-controls">
                <button
                  className="btn-icon"
                  onClick={() => fetchTeachersData(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="page-numbers">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                      onClick={() => fetchTeachersData(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  className="btn-icon"
                  onClick={() => fetchTeachersData(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight size={20} />
                </button>
                <span className="pagination-limit">10 / trang</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'positions' && (
          <div className="card">
            <div className="card-header">
              <h2>Danh sách vị trí làm việc (công tác) của giáo viên</h2>
              <button className="btn-primary" onClick={() => setShowPositionDrawer(true)}>
                <Plus size={16} />
                <span>Tạo</span>
              </button>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>STT</th>
                    <th>Mã</th>
                    <th>Tên</th>
                    <th>Trạng thái</th>
                    <th>Mô tả</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {positions.map((position, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td style={{ fontWeight: 500 }}>{position.code}</td>
                      <td>{position.name}</td>
                      <td><span className="badge">{position.isActive ? 'Hoạt động' : 'Ngừng'}</span></td>
                      <td>{position.des}</td>
                      <td><button className="btn-icon">...</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
      {showTeacherDrawer && (
        <div className="drawer open">
          <div className="drawer-content">
            <div className="drawer-header">
              <h2>Tạo thông tin giáo viên</h2>
              <button className="btn-icon" onClick={() => setShowTeacherDrawer(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="drawer-body">
              <div className="avatar-upload">
                <div className="avatar-placeholder">
                  <Upload size={32} />
                </div>
                <button className="btn-link">Chọn ảnh</button>
              </div>

              <div className="form-section">
                <h3>Thông tin cá nhân</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Họ và tên <span className="required">*</span></label>
                    <input
                      type="text"
                      value={teacherForm.name}
                      onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                      placeholder="Vd: Nguyễn Văn A"
                    />
                  </div>
                  <div className="form-group">
                    <label>Ngày sinh <span className="required">*</span></label>
                    <input
                      type="date"
                      value={teacherForm.birthDate}
                      onChange={(e) => setTeacherForm({ ...teacherForm, birthDate: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Số điện thoại <span className="required">*</span></label>
                    <input
                      type="tel"
                      value={teacherForm.phone}
                      onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                      placeholder="Nhập số điện thoại"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email <span className="required">*</span></label>
                    <input
                      type="email"
                      value={teacherForm.email}
                      onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                      placeholder="example@school.edu.vn"
                    />
                  </div>
                  <div className="form-group">
                    <label>Số căn cước <span className="required">*</span></label>
                    <input
                      type="text"
                      value={teacherForm.citizenId}
                      onChange={(e) => setTeacherForm({ ...teacherForm, citizenId: e.target.value })}
                      placeholder="Nhập số CCCD"
                    />
                  </div>
                  <div className="form-group">
                    <label>Địa chỉ <span className="required">*</span></label>
                    <input
                      type="text"
                      value={teacherForm.address}
                      onChange={(e) => setTeacherForm({ ...teacherForm, address: e.target.value })}
                      placeholder="Địa chỉ thường trú"
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Thông tin công tác</h3>
                <div className="form-group">
                  <label>Vị trí công tác <span className="required">*</span></label>
                  <select
                    value={teacherForm.positionId}
                    onChange={(e) => setTeacherForm({ ...teacherForm, positionId: e.target.value })}
                  >
                    <option value="">Chọn các vị trí công tác</option>
                    {positions.map((pos, idx) => (
                      <option key={idx} value={pos.code}>{pos.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-section">
                <h3>Học vị</h3>
                <div className="form-grid-3">
                  <div className="form-group">
                    <label>Bậc</label>
                    <input
                      type="text"
                      value={teacherForm.degree}
                      onChange={(e) => setTeacherForm({ ...teacherForm, degree: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Trường học</label>
                    <input
                      type="text"
                      value={teacherForm.school}
                      onChange={(e) => setTeacherForm({ ...teacherForm, school: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Chuyên ngành</label>
                    <input
                      type="text"
                      value={teacherForm.major}
                      onChange={(e) => setTeacherForm({ ...teacherForm, major: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Tốt nghiệp</label>
                    <input
                      type="number"
                      value={teacherForm.year}
                      onChange={(e) => setTeacherForm({ ...teacherForm, year: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="drawer-footer">
                <button className="btn-secondary" onClick={() => setShowTeacherDrawer(false)}>Hủy</button>
                <button className="btn-primary" onClick={handleCreateTeacher}>Lưu</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {showPositionDrawer && (
        <div className="drawer open">
          <div className="drawer-content drawer-small">
            <div className="drawer-header">
              <h2>Vị trí công tác</h2>
              <button className="btn-icon" onClick={() => setShowPositionDrawer(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="drawer-body">
              <div className="form-group">
                <label>Mã <span className="required">*</span></label>
                <input
                  type="text"
                  value={positionForm.code}
                  onChange={(e) => setPositionForm({ ...positionForm, code: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Tên <span className="required">*</span></label>
                <input
                  type="text"
                  value={positionForm.name}
                  onChange={(e) => setPositionForm({ ...positionForm, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Mô tả <span className="required">*</span></label>
                <textarea
                  value={positionForm.description}
                  onChange={(e) => setPositionForm({ ...positionForm, description: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="form-group">
                <label>Trạng thái <span className="required">*</span></label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="positionStatus"
                      value="active"
                      checked={positionForm.status === 'active'}
                      onChange={(e) => setPositionForm({ ...positionForm, status: e.target.value })}
                    />
                    <span>Hoạt động</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="positionStatus"
                      value="inactive"
                      checked={positionForm.status === 'inactive'}
                      onChange={(e) => setPositionForm({ ...positionForm, status: e.target.value })}
                    />
                    <span>Ngừng</span>
                  </label>
                </div>
              </div>

              <div className="drawer-footer">
                <button className="btn-secondary" onClick={() => setShowPositionDrawer(false)}>Hủy</button>
                <button className="btn-primary" onClick={handleCreatePosition}>Lưu</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
