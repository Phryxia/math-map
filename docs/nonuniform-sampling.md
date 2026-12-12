# 비균일 표본화

# 개요

**비균일 표본화(nonuniform sampling)** 는 대역이 제한된 신호를 같은 간격이 아닌 시각들에서 잰 값으로 복원하는 문제다. 측정 장치의 시계가 흔들려 정수 시각 $n$ 대신 $n+0.1$, $n-0.2$ 처럼 어긋난 시각에서 값을 쟀거나, 표본 몇 개를 잃어버렸을 때 [표본화 정리](sampling-theorem.md)의 복원 공식은 그대로 쓸 수 없다. 비균일 표본화는 표본 시각의 집합이 얼마나 촘촘해야 신호가 안정적으로 정해지는지를 그 집합의 밀도로 판정하고, 정수에서 조금 어긋난 시각이면 복원이 된다는 것을 보인다.

# 직관

표본화 정리의 대역 $1/2$ 짜리 함수는 정수 시각의 표본으로 정해진다. 정수 시각 하나, 예를 들어 $0$ 의 표본을 잃었다고 하자. sinc 함수 $\mathrm{sinc}(t)$ 는 대역이 $1/2$ 이고 $0$ 이 아닌 모든 정수에서 값이 $0$ 이다. 그래서 $f$ 와 $f+c\thinspace\mathrm{sinc}$ 는 남은 표본이 모두 같고, 남은 표본으로는 $f$ 를 정할 수 없다.

정수 시각은 대역 $1/2$ 에서 남는 표본이 없는 간격이다. 표본을 하나만 잃어도 복원이 깨진다. 반대로 간격을 $0.9$ 로 좁혀 재면 단위 길이마다 표본이 $1/0.9\approx 1.11$ 개이고, 표본 몇 개를 잃거나 시각이 조금 흔들려도 신호가 정해진다.

남는 표본이 없는 정수 시각에서도 시각이 조금 흔들리는 것은 견딘다. 시각 $n$ 을 $\lambda_n$ 으로 옮겨도 모든 $n$ 에서 $\vert\lambda_n-n\vert$ 가 $1/4$ 보다 작은 한 값 이하이면 표본 $f(\lambda_n)$ 이 $f$ 를 정하고, 표본의 작은 오차는 복원의 작은 오차로만 번진다.

# 정의

[Fourier 변환](fourier-transform.md)을 $\hat f(\xi)=\int f(t)e^{-2\pi i\xi t}\thinspace dt$ 로 둔다. 대역 $B$ 인 Paley–Wiener 공간 $\mathrm{PW}\_B$ 는 $\hat f$ 가 $\lbrack -B,B\rbrack$ 밖에서 거의 어디서나 $0$ 인 $f\in L^2(\mathbb R)$ 전체다(표본화 정리 문서와 같은 정의). $f\in\mathrm{PW}\_B$ 의 값은 다음과 같다.

$$
f(\lambda)=\int_{-B}^{B}\hat f(\xi)\thinspace e^{2\pi i\lambda\xi}\thinspace d\xi
$$

## 분리된 집합

실수의 부분집합 $\Lambda$ 의 서로 다른 두 점 사이 거리의 하한이 양수이면 $\Lambda$ 를 **분리된 집합(separated set)** 이라 한다. 정수 집합 $\mathbb Z$ 와 직관 절의 $\lbrace\lambda_n\rbrace$ 은 분리되어 있다. $\vert\lambda_n-n\vert\le L\lt 1/4$ 이면 이웃한 두 점의 거리가 $1-2L\gt 1/2$ 이상이다.

## 표본화 집합과 보간 집합

분리된 집합 $\Lambda$ 가 다음을 만족하는 상수 $0\lt a\le b$ 를 가지면 $\Lambda$ 를 $\mathrm{PW}\_B$ 의 **표본화 집합(sampling set)** 이라 한다.

$$
a\Vert f\Vert_2^2\le\sum_{\lambda\in\Lambda}\vert f(\lambda)\vert^2\le b\Vert f\Vert_2^2\qquad(f\in\mathrm{PW}\_B)
$$

왼쪽 부등식은 표본이 $f$ 를 정하고, 표본의 오차가 $f$ 의 오차를 $1/\sqrt a$ 배 이상으로 키우지 않는다는 뜻이다. 직관 절에서 $\mathbb Z$ 는 $\mathrm{PW}\_{1/2}$ 의 표본화 집합이고 $\mathbb Z\setminus\lbrace 0\rbrace$ 은 아니다.

제곱합이 유한한 모든 수열 $(c_\lambda)$ 에 대해 $f(\lambda)=c_\lambda$ 인 $f\in\mathrm{PW}\_B$ 가 있으면 $\Lambda$ 를 **보간 집합(interpolating set)** 이라 한다. 표본화 집합이면서 보간 집합인 것을 **완전 보간 집합(complete interpolating set)** 이라 한다. $\mathbb Z$ 는 $\mathrm{PW}\_{1/2}$ 의 완전 보간 집합이다.

## Beurling 밀도

길이 $r$ 인 구간에 든 $\Lambda$ 의 점 수를 구간의 위치에 대해 최소, 최대로 잡아 다음 두 값을 정의한다.

$$
D^-(\Lambda)=\lim_{r\to\infty}\min_{x\in\mathbb R}\frac{\char35{}(\Lambda\cap\lbrack x,x+r\rbrack)}{r},\qquad D^+(\Lambda)=\lim_{r\to\infty}\max_{x\in\mathbb R}\frac{\char35{}(\Lambda\cap\lbrack x,x+r\rbrack)}{r}
$$

이것을 **아래 Beurling 밀도(lower Beurling density)** 와 **위 Beurling 밀도(upper Beurling density)** 라 한다. $\mathbb Z$ 와 $\mathbb Z\setminus\lbrace 0\rbrace$ 은 두 밀도가 모두 $1$ 이고, 간격 $0.9$ 의 격자는 둘 다 $1/0.9$ 다.

# 성질

## 표본화와 지수함수의 프레임

Hilbert 공간 $H$ 의 벡터 모임 $\lbrace e_\lambda\rbrace$ 이 모든 $g\in H$ 에 대해 다음을 만족하는 상수 $0\lt a\le b$ 를 가지면 **프레임(frame)** 이라 한다.

$$
a\Vert g\Vert^2\le\sum_{\lambda}\vert\langle g,e_\lambda\rangle\vert^2\le b\Vert g\Vert^2
$$

프레임에서 벡터를 하나라도 빼면 더는 프레임이 아닐 때 그 모임을 **Riesz 기저(Riesz basis)** 라 한다. 정규직교 기저는 $a=b=1$ 인 Riesz 기저다.

$f(\lambda)$ 는 $\hat f$ 와 함수 $e^{2\pi i\lambda\xi}$ 의 $L^2\lbrack -B,B\rbrack$ 내적이고, Plancherel 정리로 $\Vert f\Vert_2=\Vert\hat f\Vert_2$ 다. 그래서 표본화 부등식은 $g=\hat f$ 에 대한 프레임 부등식과 같은 식이고, $\Lambda$ 가 표본화 집합인 것은 지수함수 모임 $\lbrace e^{2\pi i\lambda\xi}\rbrace\_{\lambda\in\Lambda}$ 이 $L^2\lbrack -B,B\rbrack$ 의 프레임(frame)인 것과 동치다. 완전 보간 집합인 것은 이 모임이 Riesz 기저(Riesz basis)인 것과 동치다.[^1] 프레임과 Riesz 기저의 유한 차원 판은 [유한 프레임](finite-frames.md)이다.

## Kadec 1/4 정리

**Kadec 1/4 정리(Kadec 1/4 theorem)**. 실수열 $(\lambda_n)\_{n\in\mathbb Z}$ 이 모든 $n$ 에서 $\vert\lambda_n-n\vert\le L\lt 1/4$ 를 만족하면 $\lbrace e^{2\pi i\lambda_n\xi}\rbrace$ 는 $L^2\lbrack -1/2,1/2\rbrack$ 의 Riesz 기저이고, $\lbrace\lambda_n\rbrace$ 은 $\mathrm{PW}\_{1/2}$ 의 완전 보간 집합이다.[^2]

증명의 요지. $e^{2\pi i\lambda_n\xi}-e^{2\pi in\xi}$ 를 $\delta_n=\lambda_n-n$ 에 대해 전개해, 정규직교 기저 $\lbrace e^{2\pi in\xi}\rbrace$ 를 새 모임으로 보내는 작용소와 항등작용소의 차의 노름이 $1-\cos\pi L+\sin\pi L$ 이하임을 보인다. 이 값은 $L\lt 1/4$ 에서 $1$ 보다 작으므로 그 작용소가 역을 갖는다.

상수 $1/4$ 는 바꿀 수 없다. $\lambda_0=0$ 이고 $n\gt 0$ 에서 $\lambda_n=n-1/4$, $n\lt 0$ 에서 $\lambda_n=n+1/4$ 로 두면 Riesz 기저가 아니다.[^2]

## Landau 밀도 정리

**Landau 밀도 정리(Landau's density theorem)**. $\Lambda$ 가 $\mathrm{PW}\_B$ 의 표본화 집합이면 $D^-(\Lambda)\ge 2B$ 이고, 보간 집합이면 $D^+(\Lambda)\le 2B$ 다.[^3]

$2B$ 가 표본화 정리의 Nyquist 율이다. 표본 시각이 고르지 않아도 단위 길이당 표본 수의 하한이 Nyquist 율보다 작으면 복원이 안정적이지 않다. 완전 보간 집합은 두 밀도가 모두 $2B$ 다.

## Beurling 정리

분리된 집합 $\Lambda$ 가 $D^-(\Lambda)\gt 2B$ 이면 $\mathrm{PW}\_B$ 의 표본화 집합이고, $D^+(\Lambda)\lt 2B$ 이면 보간 집합이다.[^1] 밀도가 정확히 $2B$ 인 경우는 밀도만으로 가를 수 없다. $\mathbb Z$ 와 $\mathbb Z\setminus\lbrace 0\rbrace$ 은 밀도가 같지만 앞의 것만 표본화 집합이다.

# 활용

- 흔들리는 시계의 표본. 표본 시각의 오차가 표본 간격의 $1/4$ 미만이면 Kadec 1/4 정리에 따라 Nyquist 율로 잰 표본이 신호를 안정적으로 정한다.
- 잃어버린 표본. Nyquist 율보다 높은 율로 재면 Beurling 정리에 따라 유한 개의 표본을 잃어도 남은 집합의 아래 밀도가 그대로여서 복원이 된다. 정확히 Nyquist 율로 재면 표본 하나만 잃어도 복원이 안 된다.
- 반복 복원. 표본화 집합에서는 표본값으로 만든 근사를 되풀이해 고치는 반복이 $f$ 로 수렴한다. $k$ 번 반복한 오차는 표본화 부등식의 상수로 만든 $((b-a)/(b+a))^k$ 의 상수배 이하다.[^4]

[^1]: Kristian Seip, *Interpolation and Sampling in Spaces of Analytic Functions*, American Mathematical Society, 2004, 2장 (Paley–Wiener 공간의 표본화와 보간, Beurling 의 충분조건).
[^2]: Robert M. Young, *An Introduction to Nonharmonic Fourier Series*, revised ed., Academic Press, 2001, 1장 (Kadec 1/4 정리와 그 상수의 최선성).
[^3]: H. J. Landau, "Necessary density conditions for sampling and interpolation of certain entire functions", *Acta Mathematica* 117 (1967), 37–52.
[^4]: R. J. Duffin, A. C. Schaeffer, "A class of nonharmonic Fourier series", *Transactions of the American Mathematical Society* 72 (1952), 341–366. 프레임의 정의와 프레임 반복.

# 연관 문서

## 선수지식

- [표본화 정리](sampling-theorem.md)
- [Paley–Wiener 정리](paley-wiener-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #functional_analysis #signal_processing
