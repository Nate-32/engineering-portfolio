import React from 'react';
import './primary-button.css';

export interface PrimaryButtonProps {
  label: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onClick,
  type = 'button',
  disabled = false,
}) => (
  <button
    type={type}
    className="primary-button"
    onClick={onClick}
    disabled={disabled}
  >
    {label}
  </button>
);
