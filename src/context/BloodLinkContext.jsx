import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_DONORS,
  INITIAL_REQUESTS,
  INITIAL_CAMPS,
  INITIAL_NOTIFICATIONS,
} from '../data/demoData';
import { normalizeLocationRecord } from '../data/indiaLocations';

const BloodLinkContext = createContext(null);

const STORAGE_KEYS = {
  DONORS: 'bloodlink_donors_v2',
  REQUESTS: 'bloodlink_requests_v2',
  CAMPS: 'bloodlink_camps_v2',
  NOTIFICATIONS: 'bloodlink_notifications_v2',
  CONNECTIONS: 'bloodlink_connections_v2',
  USER: 'bloodlink_demo_user_v2',
};

function loadFromStorage(key, fallback, normalizer = null) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && normalizer) {
      return parsed.map(normalizer);
    }
    return parsed;
  } catch {
    return fallback;
  }
}

export function BloodLinkProvider({ children }) {
  const [donors, setDonors] = useState(() =>
    loadFromStorage(STORAGE_KEYS.DONORS, INITIAL_DONORS, normalizeLocationRecord)
  );
  const [requests, setRequests] = useState(() =>
    loadFromStorage(STORAGE_KEYS.REQUESTS, INITIAL_REQUESTS, normalizeLocationRecord)
  );
  const [camps, setCamps] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CAMPS, INITIAL_CAMPS, normalizeLocationRecord)
  );
  const [notifications, setNotifications] = useState(() =>
    loadFromStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS)
  );
  const [connections, setConnections] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CONNECTIONS, [
      {
        id: 'CON-101',
        donorId: 'DNR-1001',
        requesterName: 'Arijit Ghosh',
        hospital: 'SSKM Medical College & Hospital',
        bloodGroup: 'O+',
        message: 'Checking availability for emergency backup unit.',
        status: 'Pending',
        createdAt: '2026-12-22T10:30:00Z',
      },
    ])
  );
  const [currentUser, setCurrentUser] = useState(() =>
    loadFromStorage(STORAGE_KEYS.USER, {
      isAuthenticated: true,
      role: 'donor',
      name: 'Ananya Chatterjee',
      email: 'ananya.c@demo.bloodlink.edu',
      donorId: 'DNR-1001',
      verifiedRequester: true,
    })
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donors));
    } catch {
      // ignore storage quota errors
    }
  }, [donors]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
    } catch {}
  }, [requests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CAMPS, JSON.stringify(camps));
    } catch {}
  }, [camps]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    } catch {}
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CONNECTIONS, JSON.stringify(connections));
    } catch {}
  }, [connections]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    } catch {}
  }, [currentUser]);

  const addNotification = (title, message, type = 'update') => {
    const newNotif = {
      id: `NTF-${Date.now()}`,
      type,
      title,
      message,
      time: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev].slice(0, 20));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const registerDonor = (formData) => {
    const normalizedEmail = formData.email.trim().toLowerCase();
    const normalizedCollegeId = formData.collegeId.trim().toLowerCase();

    const duplicate = donors.find(
      (d) =>
        d.email.toLowerCase() === normalizedEmail ||
        d.collegeId.toLowerCase() === normalizedCollegeId
    );

    if (duplicate) {
      return {
        success: false,
        error:
          'A donor with this College ID or Email Address is already registered.',
      };
    }

    const newDonor = {
      id: `DNR-${1000 + donors.length + 1}`,
      fullName: formData.fullName.trim(),
      collegeId: formData.collegeId.trim().toUpperCase(),
      email: normalizedEmail,
      mobile: formData.mobile.trim(),
      bloodGroup: formData.bloodGroup,
      department: formData.department,
      yearSemester: formData.yearSemester,
      state: formData.state,
      district: formData.district,
      area: formData.area.trim(),
      lastDonationDate: formData.lastDonationDate || '',
      availabilityStatus: formData.availabilityStatus || 'Available',
      consentGiven: Boolean(formData.consentGiven),
      verified: false,
      medicalEligibilityNote: 'Eligibility to be confirmed by medical professional',
      donationsCount: formData.lastDonationDate ? 1 : 0,
      reported: false,
      isDemo: false,
      createdAt: new Date().toISOString(),
    };

    setDonors((prev) => [newDonor, ...prev]);
    setCurrentUser({
      isAuthenticated: true,
      role: 'donor',
      name: newDonor.fullName,
      email: newDonor.email,
      donorId: newDonor.id,
      verifiedRequester: true,
    });
    addNotification(
      'New Donor Registered',
      `${newDonor.fullName} (${newDonor.bloodGroup}) joined from ${newDonor.district}, ${newDonor.state}.`,
      'update'
    );

    return { success: true, donor: newDonor };
  };

  const updateDonorProfile = (donorId, updates) => {
    setDonors((prev) =>
      prev.map((d) => (d.id === donorId ? { ...d, ...updates } : d))
    );
    addNotification(
      'Donor Profile Updated',
      'Your donor profile and location details have been updated.',
      'update'
    );
  };

  const toggleDonorAvailability = (donorId) => {
    setDonors((prev) =>
      prev.map((d) => {
        if (d.id !== donorId) return d;
        const nextStatus =
          d.availabilityStatus === 'Available' ? 'Unavailable' : 'Available';
        return { ...d, availabilityStatus: nextStatus };
      })
    );
  };

  const verifyDonor = (donorId) => {
    setDonors((prev) =>
      prev.map((d) => (d.id === donorId ? { ...d, verified: !d.verified } : d))
    );
  };

  const removeDonor = (donorId) => {
    setDonors((prev) => prev.filter((d) => d.id !== donorId));
    addNotification(
      'Admin Action',
      `Donor record ${donorId} was removed by administrator.`,
      'update'
    );
  };

  const reportDonor = (donorId) => {
    setDonors((prev) =>
      prev.map((d) => (d.id === donorId ? { ...d, reported: true } : d))
    );
    addNotification(
      'Donor Reported',
      `Record ${donorId} flagged for admin review.`,
      'emergency'
    );
  };

  const resolveReport = (donorId) => {
    setDonors((prev) =>
      prev.map((d) => (d.id === donorId ? { ...d, reported: false } : d))
    );
  };

  const submitEmergencyRequest = (formData) => {
    const reqNum = 45 + requests.length;
    const newReq = {
      id: `REQ-2026-0${reqNum}`,
      patientName: formData.patientName.trim(),
      bloodGroup: formData.bloodGroup,
      hospitalName: formData.hospitalName.trim(),
      state: formData.state,
      district: formData.district,
      area: formData.area.trim(),
      unitsRequired: Number(formData.unitsRequired) || 1,
      requiredDate: formData.requiredDate,
      contactPerson: formData.contactPerson.trim(),
      contactNumber: formData.contactNumber.trim(),
      description: formData.description.trim(),
      status: 'Pending',
      isUrgent: Boolean(formData.isUrgent ?? true),
      matchedDonorId: null,
      isDemo: false,
      createdAt: new Date().toISOString(),
    };

    setRequests((prev) => [newReq, ...prev]);

    const matchingDonors = donors.filter(
      (d) =>
        d.bloodGroup === newReq.bloodGroup &&
        d.availabilityStatus === 'Available' &&
        d.consentGiven &&
        d.state === newReq.state
    );

    addNotification(
      `Emergency ${newReq.bloodGroup} Request (${newReq.id})`,
      `${newReq.hospitalName} (${newReq.district}, ${newReq.state}) needs ${newReq.unitsRequired} unit(s). ${matchingDonors.length} consented matching donor(s) alerted.`,
      'emergency'
    );

    return {
      success: true,
      request: newReq,
      matchingDonorsCount: matchingDonors.length,
    };
  };

  const updateRequestStatus = (requestId, status, matchedDonorId = null) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status,
              matchedDonorId: matchedDonorId || r.matchedDonorId,
            }
          : r
      )
    );
    addNotification(
      `Request ${requestId} Updated`,
      `Status changed to ${status}.`,
      'update'
    );
  };

  const requestDonorConnection = (donorId, requesterInfo) => {
    const targetDonor = donors.find((d) => d.id === donorId);
    if (!targetDonor) return { success: false };

    const newConn = {
      id: `CON-${Date.now()}`,
      donorId,
      requesterName: requesterInfo.requesterName || currentUser.name,
      hospital: requesterInfo.hospital || 'Campus Medical Referral',
      bloodGroup: targetDonor.bloodGroup,
      message: requesterInfo.message || 'Urgent blood requirement connection request.',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    setConnections((prev) => [newConn, ...prev]);
    addNotification(
      'Connection Request Sent',
      `Connection request sent to ${targetDonor.fullName} (${targetDonor.bloodGroup}).`,
      'update'
    );
    return { success: true, connection: newConn };
  };

  const updateConnectionStatus = (connId, status) => {
    setConnections((prev) =>
      prev.map((c) => (c.id === connId ? { ...c, status } : c))
    );
  };

  const registerForCamp = (campId, attendeeName) => {
    setCamps((prev) =>
      prev.map((c) =>
        c.id === campId && c.registeredCount < c.capacity
          ? { ...c, registeredCount: c.registeredCount + 1 }
          : c
      )
    );
    addNotification(
      'Camp Registration Confirmed',
      `${attendeeName || currentUser.name} registered for donation camp ${campId}.`,
      'camp'
    );
  };

  const loginDemoUser = (role, customInfo = {}) => {
    if (role === 'admin') {
      setCurrentUser({
        isAuthenticated: true,
        role: 'admin',
        name: customInfo.name || 'Dr. S. Chakraborty (Admin)',
        email: customInfo.email || 'admin@bloodlink.edu',
        donorId: null,
        verifiedRequester: true,
      });
    } else if (role === 'donor') {
      const firstDonor = donors[0];
      setCurrentUser({
        isAuthenticated: true,
        role: 'donor',
        name: customInfo.name || firstDonor?.fullName || 'Demo Donor',
        email: customInfo.email || firstDonor?.email || 'donor@demo.bloodlink.edu',
        donorId: firstDonor?.id || 'DNR-1001',
        verifiedRequester: true,
      });
    } else {
      setCurrentUser({
        isAuthenticated: true,
        role: 'student',
        name: customInfo.name || 'Campus Student',
        email: customInfo.email || 'student@demo.bloodlink.edu',
        donorId: null,
        verifiedRequester: true,
      });
    }
  };

  const logoutDemoUser = () => {
    setCurrentUser({
      isAuthenticated: false,
      role: 'guest',
      name: 'Guest User',
      email: '',
      donorId: null,
      verifiedRequester: false,
    });
  };

  const resetDemoData = () => {
    setDonors(INITIAL_DONORS);
    setRequests(INITIAL_REQUESTS);
    setCamps(INITIAL_CAMPS);
    setNotifications(INITIAL_NOTIFICATIONS);
  };

  return (
    <BloodLinkContext.Provider
      value={{
        donors,
        requests,
        camps,
        notifications,
        connections,
        currentUser,
        registerDonor,
        updateDonorProfile,
        toggleDonorAvailability,
        verifyDonor,
        removeDonor,
        reportDonor,
        resolveReport,
        submitEmergencyRequest,
        updateRequestStatus,
        requestDonorConnection,
        updateConnectionStatus,
        registerForCamp,
        addNotification,
        markAllNotificationsRead,
        loginDemoUser,
        logoutDemoUser,
        resetDemoData,
      }}
    >
      {children}
    </BloodLinkContext.Provider>
  );
}

export function useBloodLink() {
  const ctx = useContext(BloodLinkContext);
  if (!ctx) {
    throw new Error('useBloodLink must be used inside BloodLinkProvider');
  }
  return ctx;
}
