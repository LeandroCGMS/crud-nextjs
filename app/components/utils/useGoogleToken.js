'use client';

import { useCallback } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { toast } from 'sonner';

export function useGoogleToken() {
	const { executeRecaptcha } = useGoogleReCaptcha();

	// Função para gerar o token quando necessário
	const getGoogleToken = useCallback(async (action = 'submit_form') => {
		if (!executeRecaptcha) {
			toast.error('Um recurso do Google Recaptcha V3 ainda não está pronto ou não carregou. Tente novamente, ou contacte o administrador do sistema.');
			return null;
		}

		try {
			const token = await executeRecaptcha(action);
			if (!token) {
				toast.error('Falha ao gerar o token do reCAPTCHA. Tente novamente, ou contacte o administrador do sistema.');
				return null;
			}
			return token;
		} catch (error) {
			toast.error('Erro ao executar o reCAPTCHA. Tente novamente, ou contacte o administrador do sistema.');		
			return null;
		}
	}, [executeRecaptcha]);

	// Retorna a função e o status de prontidão
	return {
		getGoogleToken,
		isReady: !!executeRecaptcha,
	};
}