# Gibbs 현상

# 개요

**Gibbs 현상(Gibbs phenomenon)** 은 끊어진 곳이 있는 함수를 사인파의 합으로 근사할 때, 끊어진 곳 바로 옆에서 근사가 함수의 값을 일정한 비율만큼 넘어서는 현상이다. $-1$ 과 $1$ 사이를 오가는 사각파를 사인파 다섯 개로 그리면 높이 $1$ 인 자리 옆에서 근사가 $1.18$ 까지 올라간다. 사인파를 백 개로 늘려도 이 봉우리는 좁아질 뿐 $1.18$ 아래로 내려오지 않는다.

이 문서는 봉우리의 높이가 끊어진 크기의 약 $9$ 퍼센트로 정해진다는 것을 적분 하나로 계산하고, 부분합을 평균하면 봉우리가 사라진다는 것을 보인다.

# 직관

[Fourier 급수](fourier-series.md)는 주기함수를 사인파와 코사인파의 합으로 적는다. 구간 $(0,\pi)$ 에서 $1$, 구간 $(-\pi,0)$ 에서 $-1$ 인 사각파 $f$ 의 Fourier 급수에는 홀수 진동수의 사인파만 있다.

$$
f(x)=\frac{4}{\pi}\Bigl(\sin x+\frac{\sin 3x}{3}+\frac{\sin 5x}{5}+\frac{\sin 7x}{7}+\cdots\Bigr)
$$

진동수 $N$ 까지의 항을 더한 것을 부분합(partial sum) $S_N$ 이라 한다. 아래 그림은 사각파와 $S_9$ 를 함께 그린 것이다. $x=0$ 의 끊어진 곳 바로 오른쪽에서 파란 선이 $1$ 을 넘어 $1.18$ 까지 올라가고, 왼쪽에서는 $-1.18$ 까지 내려간다.

![높이 1 과 -1 을 오가는 사각파와, 끊어진 곳 옆에서 1.18 까지 솟는 다섯 항 부분합](figures/gibbs-phenomenon-square-wave.svg)

항을 늘리면 첫 봉우리의 위치 $x=\pi/(N+1)$ 는 $0$ 에 다가가지만 높이는 거의 그대로다.

| 부분합   | 첫 봉우리 높이 |
| -------- | -------------- |
| $S_1$    | $1.273$        |
| $S_3$    | $1.200$        |
| $S_9$    | $1.182$        |
| $S_{19}$ | $1.180$        |
| $S_{99}$ | $1.179$        |

$N=2m-1$ 로 두고 봉우리 자리 $x=\pi/(2m)$ 에서 $S_N$ 의 각 항을 다시 적는다. 점 $t_k=(2k-1)\pi/(2m)$ 를 쓰면 $\frac{\sin((2k-1)x)}{2k-1}=\frac{\pi}{2m}\cdot\frac{\sin t_k}{t_k}$ 이므로 다음이 나온다.

$$
S_N\Bigl(\frac{\pi}{2m}\Bigr)=\frac{2}{\pi}\sum_{k=1}^{m}\frac{\pi}{m}\cdot\frac{\sin t_k}{t_k}
$$

오른쪽의 합은 구간 $\lbrack 0,\pi\rbrack$ 를 폭 $\pi/m$ 인 조각 $m$ 개로 나누고 조각의 가운데 점에서 $\sin t/t$ 의 값을 높이로 삼은 직사각형 넓이의 합이다. $m$ 이 커지면 이 합은 $\sin t/t$ 의 적분으로 가고, 그 값은 $m$ 과 상관없는 수 $1.8519$ 다. 그래서 봉우리 높이는 $2\times 1.8519/\pi=1.1790$ 으로 가고 낮아지지 않는다.

# 정의

## 사인 적분

**사인 적분(sine integral)** 은 다음 함수다.

$$
\mathrm{Si}(t)=\int_0^t\frac{\sin u}{u}\thinspace du
$$

$\mathrm{Si}$ 의 도함수 $\sin t/t$ 는 $t=\pi$ 에서 처음 부호가 바뀌므로 $\mathrm{Si}$ 는 $t=\pi$ 에서 최댓값 $\mathrm{Si}(\pi)\approx 1.8519$ 를 갖고, $t\to\infty$ 이면 $\pi/2$ 로 간다. 수 $\mathrm{Si}(\pi)$ 를 **Wilbraham–Gibbs 상수(Wilbraham–Gibbs constant)** 라 한다. 직관 절의 봉우리 높이의 극한은 $2\mathrm{Si}(\pi)/\pi\approx 1.1790$ 이다.

## 도약 불연속점

함수 $f$ 가 점 $x_0$ 에서 좌극한 $f(x_0^-)$ 와 우극한 $f(x_0^+)$ 를 갖고 두 값이 다르면, $x_0$ 를 **도약 불연속점(jump discontinuity)** 이라 하고 $J=f(x_0^+)-f(x_0^-)$ 를 도약의 크기라 한다. 사각파는 $x_0=0$ 에서 $J=2$ 인 도약 불연속점을 갖는다.

## Gibbs 현상

$2\pi$ 주기함수 $f$ 가 한 주기에서 유한 개의 점을 빼면 연속 미분가능하고 그 점들에서 도약 불연속점을 가진다고 하자. 이런 $f$ 를 조각별 매끄러운 함수(piecewise smooth function)라 한다. 도약의 크기가 $J\gt 0$ 인 점 $x_0$ 에서 부분합이 다음 극한을 갖는 것을 **Gibbs 현상** 이라 한다.

$$
\lim_{N\to\infty}S_Nf\Bigl(x_0+\frac{\pi}{N+\frac12}\Bigr)=f(x_0^+)+\Bigl(\frac{\mathrm{Si}(\pi)}{\pi}-\frac12\Bigr)J
$$

괄호 안의 수는 약 $0.0895$ 다. 부분합은 $f(x_0^+)$ 를 도약 크기의 약 $9$ 퍼센트만큼 넘어선다. 사각파에서는 $1+0.0895\times 2=1.179$ 이고, 직관 절의 표가 이 값으로 간다. 왼쪽에서는 같은 크기만큼 $f(x_0^-)$ 아래로 내려간다.

Wilbraham 이 1848 년에 사각파에서 이 넘침을 계산했고, Gibbs 가 1899 년에 다시 지적했으며, Bôcher 가 1906 년에 조각별 매끄러운 함수에서 증명하고 이 이름을 붙였다[^1].

# 성질

## 도약 근처의 극한 모양

$f$ 가 조각별 매끄럽고 $x_0$ 에서 크기 $J$ 의 도약을 가지면, 유계인 $t$ 의 범위에서 고르게 다음이 성립한다.

$$
S_Nf\Bigl(x_0+\frac{t}{N+\frac12}\Bigr)\longrightarrow\frac{f(x_0^+)+f(x_0^-)}{2}+\frac{J}{\pi}\mathrm{Si}(t)
$$

$t=\pi$ 를 넣으면 정의 절의 극한이 나온다. $t\to\pm\infty$ 이면 오른쪽은 $f(x_0^+)$ 와 $f(x_0^-)$ 로 간다. 봉우리의 모양이 $f$ 와 $N$ 에 상관없이 함수 $\mathrm{Si}$ 하나로 정해지고, 가로 방향으로만 $1/N$ 배로 줄어든다.

증명의 요지. 도약마다 사각파를 평행이동하고 $J/2$ 배 한 것을 빼면 연속이고 조각별 매끄러운 함수 $g$ 가 남는다. $g$ 의 도함수는 제곱적분가능하므로 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 $g$ 의 Fourier 계수의 절댓값의 합이 유한하고, $S_Ng$ 는 $g$ 로 [균등수렴](uniform-convergence.md)한다.

남는 것은 사각파다. 사각파의 부분합 $S_{2m-1}$ 의 도함수는 다음과 같다.

$$
\frac{4}{\pi}\sum_{k=1}^m\cos((2k-1)x)=\frac{2}{\pi}\cdot\frac{\sin 2mx}{\sin x}
$$

이것을 $0$ 부터 $t/(2m)$ 까지 적분하고 $u=2mx$ 로 바꾸면 $\sin x$ 가 $x$ 로 근사되어 $\frac{2}{\pi}\mathrm{Si}(t)$ 가 나온다.

## 봉우리의 높이와 폭

봉우리는 $x_0$ 에서 거리 $\pi/N$ 정도인 자리에 있으므로, $x_0$ 가 아닌 점 $x$ 를 하나 고정하면 $N$ 이 커질 때 봉우리는 $x$ 를 지나쳐 간다. 그래서 각 점에서의 수렴과 제곱평균 오차가 $0$ 으로 가는 수렴은 모두 성립한다. 봉우리의 넓이는 높이 $0.0895J$ 에 폭 $1/N$ 정도를 곱한 크기라서 $0$ 으로 간다.

반면 $x_0$ 를 포함하는 구간에서 $\sup\vert S_Nf-f\vert$ 는 $0$ 으로 가지 않는다. 부분합의 값은 $f$ 의 값의 범위 $\lbrack\min f,\max f\rbrack$ 밖으로 나가고, 나간 크기는 $N$ 을 키워도 $0.0895J$ 로 남는다.

## 부분합의 평균

부분합 $S_0f,\dots,S_Nf$ 의 산술평균 $\sigma_Nf$ 는 $f$ 와 [Fejér 핵](fejer-kernel.md) $F_N$ 의 합성곱이다. $F_N$ 은 음이 아니고 적분이 $1$ 이므로 $\sigma_Nf$ 는 $f$ 의 값들의 가중평균이다. 그래서 다음이 성립하고 봉우리가 생기지 않는다.

$$
\min f\le\sigma_Nf\le\max f
$$

대가는 수렴 속도다. $f$ 가 상수가 아니면 $f$ 가 아무리 매끄러워도 $\sup\vert\sigma_Nf-f\vert$ 는 $1/N$ 보다 빨리 줄지 않는다. $f(x)=\sin x$ 이면 $\sigma_Nf=\frac{N}{N+1}\sin x$ 이고 오차는 정확히 $\frac{1}{N+1}\vert\sin x\vert$ 다.

## Lanczos 시그마 인자

부분합 $S_{N-1}f$ 를 점 $x$ 를 가운데 둔 길이 $2\pi/N$ 인 구간에서 평균하면, 진동수 $n$ 인 항에 다음 수가 곱해진다.

$$
\sigma_n=\frac{\sin(n\pi/N)}{n\pi/N}
$$

이 수를 **Lanczos 시그마 인자(Lanczos sigma factor)** 라 한다. 사각파에 쓰면 높이 $1$ 을 넘는 크기가 $0.179$ 에서 약 $0.024$ 로 준다. 평균에 쓰는 무게가 구간 위의 고른 무게이고 Fejér 핵처럼 모든 점에서 음이 아닌 핵이 아니므로, 봉우리가 완전히 없어지지는 않는다. 대신 $f$ 가 매끄러운 점에서는 Fejér 평균보다 빨리 수렴한다.

# 활용

- 신호처리의 울림(ringing). 이상적인 저역 통과 필터(low-pass filter)는 신호의 Fourier 성분 가운데 어떤 진동수 위를 잘라 버리므로, 계단 모양 신호를 통과시킨 출력은 Gibbs 현상과 같은 넘침과 잔물결을 가진다. [창함수](window-functions.md)로 계수를 서서히 줄이는 것은 Fejér 평균, Lanczos 시그마 인자와 같은 방법이다.
- 영상의 절단 잡음. 자기공명영상(magnetic resonance imaging, MRI)은 영상의 Fourier 계수를 유한 개만 측정하고 그 합으로 영상을 만든다. 조직의 경계처럼 밝기가 끊어지는 곳 옆에 평행한 밝고 어두운 줄이 생기고, 이것을 Gibbs 잡음(Gibbs artifact)이라 부른다.
- 불연속 해의 수치 계산. 충격파처럼 끊어진 곳이 있는 편미분방정식의 해를 Fourier 급수로 계산하면 끊어진 곳 옆의 넘침이 해 전체의 정확도를 떨어뜨린다. 계수에 시그마 인자 같은 인자를 곱하는 필터를 쓴다.

[^1]: E. Hewitt, R. E. Hewitt, "The Gibbs–Wilbraham phenomenon: An episode in Fourier analysis", Archive for History of Exact Sciences 21 (1979).

# 연관 문서

## 선수지식

- [Fourier 급수](fourier-series.md)
- [균등수렴](uniform-convergence.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #signal_processing
