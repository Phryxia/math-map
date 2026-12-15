# 굽은 함수

# 개요

**굽은 함수(bent function)** 는 이진 변수 $m$ 개의 함수 $f:\mathbb F_2^m\to\mathbb F_2$ 가운데 모든 일차식과 가장 멀리 떨어진 함수다. 두 비트 $x_1,x_2$ 를 받는 함수 $x_1x_2$ 는 $0$, $x_1$, $x_2$, $x_1+x_2$ 와 그 부정, 곧 일차식 여덟 개 모두와 정확히 입력 한 개 또는 세 개에서 값이 다르다. 암호의 비선형 부품은 출력을 입력의 일차식으로 어림하는 공격을 막아야 하므로, 일차식까지의 거리를 Walsh 계수로 재고 그 거리를 최대로 만드는 이런 함수를 쓴다.

# 직관

$f(x_1,x_2)=x_1x_2$ 의 값은 $x=00,10,01,11$ 에서 $0,0,0,1$ 이다. 일차식 $a_0+a_1x_1+a_2x_2$ 여덟 개와 비교한다. $0$ 과는 입력 하나에서 다르고, $x_1$ 의 값 $0,1,0,1$ 과도 하나, $x_2$ 의 $0,0,1,1$ 과도 하나, $x_1+x_2$ 의 $0,1,1,0$ 과는 셋에서 다르다.

부정한 넷과는 나머지 입력에서 다르므로 셋 또는 하나다. 어느 일차식으로 $f$ 를 어림해도 네 입력 가운데 하나는 틀린다.

이 비교를 한꺼번에 하려면 일차식 $a\cdot x$ 마다 맞는 입력 수에서 틀린 입력 수를 뺀 다음 값을 계산한다.

$$
W_f(a)=\sum_{x\in\mathbb F_2^m}(-1)^{f(x)+a\cdot x}
$$

$x_1x_2$ 에서는 $W_f(00)=W_f(10)=W_f(01)=2$, $W_f(11)=-2$ 이다. 네 값의 절댓값이 모두 같아 어느 일차식도 다른 일차식보다 $f$ 에 가깝지 않다. 절댓값이 전부 같은 함수가 굽은 함수다.

# 정의

함수 $f:\mathbb F_2^m\to\mathbb F_2$ 에 대해 위의 $W_f(a)$ 를 $f$ 의 Walsh 계수(Walsh coefficient)라 한다. $(-1)^{f(x)}$ 를 $\pm 1$ 값 함수로 보면 [부울 함수의 Fourier 해석](boolean-fourier.md)의 Fourier 계수에 $2^m$ 을 곱한 값이다. 모든 $a\in\mathbb F_2^m$ 에서 다음 식이 성립하면 $f$ 를 **굽은 함수** 라 한다[^1].

$$
\vert W_f(a)\vert=2^{m/2}
$$

직관 절의 $x_1x_2$ 는 $m=2$ 이고 $\vert W_f(a)\vert=2$ 다.

$f$ 와 가장 가까운 일차식까지의 거리 $\mathrm{NL}(f)$ 를 $f$ 의 비선형성(nonlinearity)이라 한다. 일차식에 상수를 더한 것까지 포함한다. 맞는 입력 수와 틀린 입력 수의 합이 $2^m$ 이므로 다음 식이 성립한다.

$$
\mathrm{NL}(f)=2^{m-1}-\frac12\max_a\vert W_f(a)\vert
$$

직관 절에서 $\mathrm{NL}(x_1x_2)=2-1=1$ 이다. 일차식에 상수를 더한 함수들의 값을 늘어놓은 것이 [Reed–Muller 부호](reed-muller-codes.md) $\mathrm{RM}(1,m)$ 이므로, $\mathrm{NL}(f)$ 는 $f$ 의 값 벡터와 이 부호 사이의 거리다.

# 성질

## 비선형성의 상한

모든 $f$ 에서 다음 부등식이 성립하고, 등호는 $f$ 가 굽은 함수일 때만 성립한다[^1].

$$
\mathrm{NL}(f)\le 2^{m-1}-2^{m/2-1}
$$

증명의 요지. 지표 $(-1)^{a\cdot x}$ 들이 직교하므로 Parseval 항등식으로 모든 $a$ 에 걸친 $W_f(a)^2$ 의 합이 $2^{2m}$ 이다. 항이 $2^m$ 개이므로 가장 큰 $W_f(a)^2$ 는 $2^m$ 이상이고, 모두 $2^m$ 일 때만 같다.

## 짝수 개의 변수

굽은 함수는 $m$ 이 짝수일 때만 있다. $W_f(a)$ 는 정수이고 굽은 함수에서 $W_f(a)^2=2^m$ 이므로 $2^m$ 이 제곱수여야 한다. $m$ 이 짝수이면 $x_1x_2$, $x_3x_4$, $\dots$, $x_{m-1}x_m$ 을 모두 더한 함수가 굽은 함수다. $W_f$ 가 변수 쌍마다 구한 Walsh 계수를 곱한 값이라 절댓값이 $2^{m/2}$ 다.

## 미분의 균형

$f$ 가 굽은 함수인 것은, $0$ 이 아닌 모든 $u$ 에서 $f(x)+f(x+u)$ 가 $x$ 의 절반에서 $0$, 절반에서 $1$ 인 것과 동치다[^1]. 다음 $C(u)$ 를 생각한다.

$$
C(u)=\sum_x(-1)^{f(x)+f(x+u)}
$$

모든 $u$ 에 걸쳐 $C(u)(-1)^{a\cdot u}$ 를 더하면 $W_f(a)^2$ 이다. 따라서 모든 $W_f(a)^2$ 가 $2^m$ 인 것과 $0$ 이 아닌 모든 $u$ 에서 $C(u)=0$ 인 것이 같다. $x_1x_2$ 에 $u=10$ 을 넣으면 $f(x)+f(x+u)=x_2$ 이고 네 점 가운데 두 점에서 $1$ 이다.

## Hadamard 행렬과 차분집합

행과 열을 $\mathbb F_2^m$ 의 원소로 번호 매긴 행렬 $H_{x,y}=(-1)^{f(x+y)}$ 를 본다. $HH^{\mathsf T}$ 의 $(x,z)$ 성분은 $C(x+z)$ 이므로, 미분의 균형에서 $f$ 가 굽은 함수인 것과 $H$ 가 [Hadamard 행렬](hadamard-matrices.md)인 것이 동치다. $f$ 가 $1$ 인 점의 집합 $D$ 는 크기가 $2^{m-1}\pm 2^{m/2-1}$ 이고, $0$ 이 아닌 각 $u$ 가 $D$ 의 두 원소의 합 $d+d'$ 으로 같은 횟수만큼 나타난다. 이런 집합을 Hadamard [차분집합](difference-sets.md)(Hadamard difference set)이라 한다.

## Maiorana–McFarland 구성

$m=2k$ 이고 $\pi$ 가 $\mathbb F_2^k$ 의 전단사, $g$ 가 $\mathbb F_2^k$ 위의 아무 함수이면, $x,y\in\mathbb F_2^k$ 에서 정의한 다음 $f$ 는 굽은 함수다.

$$
f(x,y)=x\cdot\pi(y)+g(y)
$$

$W_f(a,b)$ 에서 $x$ 에 대한 합이 $\pi(y)=a$ 인 $y$ 하나에서만 $2^k$ 이고 나머지에서 $0$ 이므로 $\vert W_f(a,b)\vert=2^k$ 다. $k=1$, $\pi$ 가 항등사상, $g=0$ 이면 $x_1x_2$ 다.

# 활용

- 블록 암호의 S-상자(S-box). [선형 공격](linear-cryptanalysis.md)(linear cryptanalysis)은 출력 비트의 일차 결합을 입력 비트의 일차식으로 어림한다. S-상자의 각 출력 결합의 비선형성이 크면 이 어림이 맞는 확률이 $1/2$ 에 가깝다. 굽은 함수는 $0$ 과 $1$ 의 개수가 같지 않아 그대로 쓰지 않고, 비선형성을 조금 낮추어 균형을 맞춘 함수를 쓴다.
- 부호 이론. $\mathrm{RM}(1,m)$ 의 피복 반지름(covering radius), 곧 $\mathbb F_2^{2^m}$ 의 벡터가 부호에서 떨어질 수 있는 최대 거리는 $m$ 이 짝수일 때 $2^{m-1}-2^{m/2-1}$ 이고 굽은 함수에서 달성된다.
- [조합적 설계](block-designs.md). Hadamard 차분집합에서 대칭 설계와 Hadamard 행렬을 얻는다.

[^1]: O. S. Rothaus, "On 'bent' functions", *Journal of Combinatorial Theory, Series A* 20 (1976), 300–305.

# 연관 문서

## 선수지식

- [부울 함수의 Fourier 해석](boolean-fourier.md)
- [Reed–Muller 부호](reed-muller-codes.md)

## 더 알아보기

- [APN 함수](apn-functions.md)
- [선형 공격](linear-cryptanalysis.md)

#combinatorics #cryptography #information_theory
