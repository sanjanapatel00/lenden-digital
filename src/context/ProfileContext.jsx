import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../lib/supabase';

export const ProfileContext = createContext(undefined);

export const ProfileProvider = ({ children, session }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = session?.user;

  const fetchProfile = useCallback(async (user) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error);
        throw error;
      }

      if (data) {
        setProfile(data);
      } else {
        // Create a new profile if none exists
        const { data: newProfile, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            full_name: user.user_metadata?.full_name,
            phone_number: user.user_metadata?.phone_number,
            enable_default_reminders: true,
            reminder_interval: 3,
          })
          .select()
          .single();

        if (insertError) throw insertError;
        setProfile(newProfile);
      }
    } catch (error) {
      console.error('An error occurred with profile handling:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchProfile(user);
    }
  }, [user, fetchProfile]);

  const updateProfile = useCallback(
    async (updatedProfileData) => {
      if (!user) return;
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('profiles')
          .update(updatedProfileData)
          .eq('id', user.id)
          .select()
          .single();

        if (error) throw error;
        if (data) setProfile(data);
      } catch (error) {
        console.error('Failed to update profile', error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [user]
  );

  const contextValue = useMemo(
    () => ({
      profile,
      loading,
      updateProfile,
    }),
    [profile, loading, updateProfile]
  );

  return <ProfileContext.Provider value={contextValue}>{children}</ProfileContext.Provider>;
};
