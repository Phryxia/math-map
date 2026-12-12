# 전달 함수

# 개요

**전달 함수(transfer function)** 는 입력을 받아 출력을 내는 선형 장치에서, 출력의 [Laplace 변환](laplace-transform.md)을 입력의 Laplace 변환으로 나눈 함수다. 전기 회로에 전압을 넣으면 축전기 전압이 늦게 따라오고, 넣는 전압의 모양이 바뀔 때마다 미분방정식을 다시 풀어야 한다.

전달 함수를 한 번 구하면 어떤 입력이든 그 변환에 전달 함수를 곱해 출력의 변환을 얻는다. 장치 둘을 이으면 두 전달 함수를 곱하고, 장치가 안정한지는 전달 함수의 분모의 근으로 판정한다.

# 직관

입력 $u(t)$ 를 받아 출력 $y(t)$ 를 내는 장치가 다음 방정식을 따르고, 처음에 $y(0)=0$ 이다.

$$
y'+y=u
$$

$u=1$ 을 넣으면 $y=1-e^{-t}$ 이고, $u=\sin t$ 를 넣으면 다른 풀이를 새로 해야 한다. 입력마다 풀지 않으려고 양변을 Laplace 변환한다. $y(0)=0$ 이므로 $sY+Y=U$ 이고, 다음이 나온다.

$$
Y(s)=\frac{1}{s+1}U(s)
$$

입력이 무엇이든 출력의 변환은 입력의 변환에 $1/(s+1)$ 을 곱한 것이다. $u=1$ 이면 $U=1/s$ 이고 $Y=1/s-1/(s+1)$ 이므로 $y=1-e^{-t}$ 가 다시 나온다.

이 장치의 출력을 둘째 장치 $y\_2'+2y\_2=2y$ 에 넣는다. 같은 계산으로 $y\_2(0)=0$ 이면 $(s+2)Y\_2=2Y$ 이므로 둘째 장치는 $2/(s+2)$ 를 곱한다. $Y=U/(s+1)$ 을 넣으면 두 장치를 이은 장치는 입력의 변환에 두 함수의 곱을 곱한다.

$$
\frac{2}{(s+1)(s+2)}
$$

$u=1$ 을 넣으면 출력의 변환과 출력은 다음과 같다.

$$
Y(s)=\frac1s-\frac{2}{s+1}+\frac{1}{s+2},\qquad y(t)=1-2e^{-t}+e^{-2t}
$$

출력에 남는 지수 $e^{-t}$, $e^{-2t}$ 는 분모의 근 $-1$, $-2$ 에서 나왔다. 근이 음수라서 두 항이 사라지고 출력이 $1$ 로 간다.

아래 그림은 $u=1$ 을 넣었을 때 첫 장치의 출력 $1-e^{-t}$ 와 이은 장치의 출력 $1-2e^{-t}+e^{-2t}$ 를 입력과 함께 그린 것이다. 두 출력 모두 입력 $1$ 로 다가가고, 이은 장치의 출력은 $t=0$ 에서 기울기가 $0$ 이라 더 늦게 오른다.

![가로축이 시간, 세로축이 값인 그림에 높이 1 의 점선 입력과 그 아래에서 1 로 다가가는 두 출력 곡선](figures/transfer-functions-step-response.svg)

# 정의

## 선형 시불변 장치

초기 상태가 $0$ 인 장치가 입력 $u$ 를 출력 $y$ 로 보내는 규칙이 선형이고, 입력을 시간 $a$ 만큼 늦추면 출력도 $a$ 만큼 늦어지면 이 장치를 **선형 시불변 장치(linear time-invariant system, LTI)** 라 한다.

LTI 장치의 출력은 어떤 함수 $g$ 와 입력의 [합성곱](convolution.md)으로 적힌다.

$$
y(t)=\int\_0^tg(\tau)u(t-\tau)\thinspace d\tau
$$

$g$ 는 순간 충격을 넣었을 때의 출력이고 **임펄스 응답(impulse response)** 이라 한다. 직관 절의 첫 장치는 $g(t)=e^{-t}$ 이고, 이은 장치는 $g(t)=2e^{-t}-2e^{-2t}$ 다.

아래 그림은 두 임펄스 응답이다. 첫 장치는 $t=0$ 에서 $1$ 로 시작해 줄어들고, 이은 장치는 $0$ 에서 시작해 $t=\ln 2$ 에서 최댓값 $1/2$ 에 이른 뒤 줄어든다.

![가로축이 시간, 세로축이 값인 그림에 1 에서 줄어드는 곡선과 0 에서 올라 0.5 근처에서 꺾여 줄어드는 곡선](figures/transfer-functions-impulse-response.svg)

## 전달 함수

LTI 장치의 **전달 함수** 는 임펄스 응답의 Laplace 변환 $G(s)$ 다. Laplace 변환의 합성곱 정리로 다음이 성립한다.

$$
Y(s)=G(s)U(s)
$$

장치가 상수계수 선형 미분방정식을 따르면 전달 함수는 유리함수다.

$$
a\_ny^{(n)}+\dots+a\_0y=b\_mu^{(m)}+\dots+b\_0u\quad\Longrightarrow\quad G(s)=\frac{b\_ms^m+\dots+b\_0}{a\_ns^n+\dots+a\_0}
$$

$m\le n$ 인 유리함수를 **진분수형(proper)** 이라 한다. 직관 절의 두 장치는 $1/(s+1)$, $2/(s+2)$ 이고 둘 다 진분수형이다.

## 극과 영점

분자와 분모의 공통인수를 약분한 유리함수 $G$ 에서, 분모의 근을 **극(pole)**, 분자의 근을 **영점(zero)** 이라 한다. 직관 절의 이은 장치는 극이 $-1$, $-2$ 이고 영점이 없다.

## 주파수 응답

허수축 위의 값 $G(i\omega)$ 를 $\omega\in\mathbb R$ 의 함수로 본 것을 **주파수 응답(frequency response)** 이라 한다. 직관 절의 첫 장치에서 $\omega=1$ 이면 $G(i)=1/(1+i)$ 이고, 크기가 $1/\sqrt 2$, 편각이 $-\pi/4$ 다.

# 성질

## 연결

전달 함수가 $G\_1$, $G\_2$ 인 두 장치를 이으면 다음이 성립한다.

- 직렬. 첫 장치의 출력을 둘째 장치에 넣으면 $G\_2G\_1$ 이다.
- 병렬. 같은 입력을 두 장치에 넣고 출력을 더하면 $G\_1+G\_2$ 다.
- 되먹임. $G\_1$ 의 출력을 $G\_2$ 에 넣고, 그 결과를 바깥 입력에서 뺀 것을 $G\_1$ 에 넣으면 전체 전달 함수가 다음과 같다.

$$
\frac{G\_1}{1+G\_1G\_2}
$$

증명은 각 연결의 식을 변환해 $Y$ 에 대해 푸는 것이다. 되먹임에서는 $Y=G\_1(U-G\_2Y)$ 를 푼다.

## 안정성과 극

입력이 유계이면 출력도 유계인 장치를 **BIBO 안정(bounded-input bounded-output stable)** 하다고 한다. 진분수형 유리 전달 함수를 가진 장치가 BIBO 안정인 것과 모든 극의 실수부가 음수인 것은 동치다.

증명의 요지. 극이 단순하면 $G$ 를 부분분수로 나누어 $g$ 가 상수와 $e^{pt}$ 꼴 항의 합으로 적히고, 중복 극이면 $t^ke^{pt}$ 꼴 항이 더해진다. 출력은 다음을 만족한다.

$$
\lvert y(t)\rvert\le\int\_0^\infty\lvert g(\tau)\rvert\thinspace d\tau\cdot\sup\lvert u\rvert
$$

그래서 $g$ 가 적분가능하면 BIBO 안정이고, 그것은 모든 극에서 $\mathrm{Re}\thinspace p\lt 0$ 인 것과 같다. 실수부가 양수인 극이 있으면 입력 $u=1$ 의 출력이 한없이 커진다. 허수축 위의 극 $i\omega$ 가 있으면 입력 $\cos\omega t$ 의 출력이 한없이 커진다.

## 정현파 입력의 정상 응답

$G$ 가 BIBO 안정이고 입력이 $u=\sin\omega t$ 이면, 출력은 시간이 지나 다음 함수에 다가간다.

$$
\lvert G(i\omega)\rvert\sin\bigl(\omega t+\arg G(i\omega)\bigr)
$$

증명의 요지. $U=\omega/(s^2+\omega^2)$ 이므로 $GU$ 를 부분분수로 나누면 $G$ 의 극에서 오는 항과 $\pm i\omega$ 에서 오는 항이 나온다. 앞의 항은 극의 실수부가 음수라서 사라진다. 뒤의 두 항은 $U$ 의 극 $\pm i\omega$ 에서의 유수로 계수를 정한다. $s=i\omega$ 의 계수는 $G(i\omega)\cdot\omega/(2i\omega)=G(i\omega)/(2i)$ 이고, $s=-i\omega$ 의 계수는 그 켤레다. 두 항을 역변환해 더한다.

$$
\frac{G(i\omega)e^{i\omega t}-\overline{G(i\omega)e^{i\omega t}}}{2i}=\mathrm{Im}\bigl(G(i\omega)e^{i\omega t}\bigr)=\lvert G(i\omega)\rvert\sin\bigl(\omega t+\arg G(i\omega)\bigr)
$$

직관 절의 첫 장치에 $\sin t$ 를 넣으면 출력은 다음 함수에 다가간다.

$$
\frac{1}{\sqrt 2}\sin\Bigl(t-\frac\pi4\Bigr)
$$

주파수 응답을 $\omega$ 에 대해 로그 눈금으로 그린 것이 [Bode 선도](bode-plot.md)다.

## 상태 공간 실현

장치가 상태 $x\in\mathbb R^n$ 의 식 $x'=Ax+Bu$, $y=Cx+Du$ 를 따르고 $x(0)=0$ 이면, 변환해서 $x$ 를 소거하면 다음이 나온다.

$$
G(s)=C(sI-A)^{-1}B+D
$$

$(sI-A)^{-1}$ 의 분모가 $\det(sI-A)$ 이므로 $G$ 의 극은 모두 $A$ 의 [고윳값](eigenvalues.md)이다. 약분 때문에 고윳값 가운데 극이 아닌 것이 생길 수 있다. 직관 절의 첫 장치는 $A=-1$, $B=C=1$, $D=0$ 이다.

## 이산 시간 장치

시각이 정수인 LTI 장치에서는 Laplace 변환 대신 [z 변환](z-transform.md)을 쓴다. 출력과 입력의 z 변환의 비 $G(z)$ 가 전달 함수이고, BIBO 안정인 것은 모든 극이 단위원 안에 있는 것과 동치다.

# 활용

- 되먹임 제어의 안정성. 되먹임 연결의 분모 $1+G\_1G\_2$ 의 근을 [Nyquist 판정법](nyquist-criterion.md)은 주파수 응답 곡선이 감는 횟수로, [Routh–Hurwitz 판정법](routh-hurwitz-criterion.md)은 분모 다항식의 계수로 센다.
- 제어기 설계. [PID 제어](pid-control.md)(proportional–integral–derivative)의 제어기는 전달 함수 $k\_p+k\_i/s+k\_ds$ 이고, [앞섬–뒤짐 보상기](lead-lag-compensator.md)는 극과 영점을 하나씩 둔 일차 유리함수다.
- 필터 설계. [Butterworth 필터](butterworth-filter.md)는 주파수 응답의 크기가 정해진 꼴이 되도록 전달 함수의 극을 고른다.
- 모형 차수 줄이기. 같은 전달 함수를 주는 상태 공간 식 가운데 차수가 가장 작은 것을 찾는 문제가 [최소 실현](minimal-realization.md)이다.

# 연관 문서

## 선수지식

- [Laplace 변환](laplace-transform.md)

## 더 알아보기

- [Nyquist 판정법](nyquist-criterion.md)
- [Bode 선도](bode-plot.md)

#analysis #signal_processing #optimization #complex_analysis
