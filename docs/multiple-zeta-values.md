# 다중 zeta 값

# 개요

**다중 zeta 값(multiple zeta value)** 은 $\sum_{m\gt n\ge 1}1/(m^2n)$ 처럼 크기 순서를 정한 정수 여러 개의 거듭제곱의 역수를 모두 더한 값이다. Euler 는 이 합이 $\zeta(3)$ 과 같다는 것을 보였다. 이런 합들 사이에는 유리수 계수의 등식이 많고, 어느 합이 다른 합들로 적히는지가 문제다. 다중 zeta 값의 이론은 합의 범위를 나누는 규칙과 적분 변수의 순서를 섞는 규칙, 두 곱셈 규칙으로 이 등식들을 만든다.

# 직관

$\zeta(2)=\pi^2/6$ 과 $\zeta(4)=\pi^4/90$ 은 닫힌 형태로 알려져 있다. 이런 값들 사이의 관계를 찾으려고 두 값의 곱을 급수로 펼친다.

$$
\zeta(2)^2=\sum_{m\ge 1}\sum_{n\ge 1}\frac{1}{m^2n^2}
$$

이중 합의 범위를 $m\gt n$, $m\lt n$, $m=n$ 셋으로 가른다. 앞의 두 조각은 $m$ 과 $n$ 을 맞바꾸면 서로 같고, 마지막 조각은 $\sum_m m^{-4}=\zeta(4)$ 다.

$$
\zeta(2)^2=2\sum_{m\gt n\ge 1}\frac{1}{m^2n^2}+\zeta(4)
$$

$\zeta(2)^2=\pi^4/36$ 과 $\zeta(4)=\pi^4/90$ 을 넣으면 순서 조건이 붙은 급수의 값이 $\pi^4/120$ 이다. 곧 zeta 값의 곱을 펼치면 변수에 크기 순서가 붙은 급수가 나오고, 그 값이 다시 zeta 값으로 쓰인다.

이렇게 나온 급수가 다중 zeta 값이다. 변수를 셋 이상으로 늘리면 순서 조건도 그만큼 늘어난다.

# 정의

다중 zeta 값은 양의 정수 $s_1,\dots,s_k$ 에 대한 급수

$$
\zeta(s_1,\dots,s_k)=\sum_{n_1\gt n_2\gt\cdots\gt n_k\ge 1}\frac{1}{n_1^{s_1}n_2^{s_2}\cdots n_k^{s_k}}
$$

의 값이다. $w=s_1+\cdots+s_k$ 를 **무게(weight)** 라 하고, $k$ 를 **깊이(depth)** 라 한다. 급수는 $s_1\ge 2$ 일 때 수렴하고 $s_1=1$ 이면 발산한다. 깊이가 $1$ 이면 [Riemann zeta 함수](riemann-zeta.md)의 정수점 값이다.

개요의 $\zeta(2,1)=\sum_{m\gt n\ge1}1/(m^2n)$ 은 무게 $3$, 깊이 $2$ 이고, 직관 절의 $\zeta(2,2)=\pi^4/120$ 은 무게 $4$, 깊이 $2$ 다. $\zeta(1,1)$ 은 $s_1=1$ 이므로 발산한다.

## 반복 적분 표현

$\omega_0=dt/t$ 와 $\omega_1=dt/(1-t)$ 두 [미분형식](differential-forms.md)의 단어로 같은 값을 쓰고, 이것을 반복 적분 표현(iterated integral representation)이라 한다. 무게 $w$ 의 다중 zeta 값은 단체 $0\lt t_w\lt\cdots\lt t_1\lt 1$ 위의 $w$ 겹 적분이고, 단어는 큰 변수 쪽부터 각 $s_i$ 를 $\omega_0^{s_i-1}\omega_1$ 로 바꾸어 이어 붙인 것이다.

$$
\zeta(2)=\int_{0\lt t_2\lt t_1\lt 1}\frac{dt_1}{t_1}\thinspace\frac{dt_2}{1-t_2}
$$

안쪽 적분은 다음과 같다.

$$
\int_0^{t_1}\frac{dt_2}{1-t_2}=-\log(1-t_1)=\sum_{n\ge 1}\frac{t_1^n}{n}
$$

이것을 $dt_1/t_1$ 로 적분하면 $\sum_n n^{-2}$ 가 나온다. 일반 단어에서도 $\omega_1$ 이 등비급수를 내놓고 $\omega_0$ 가 지수를 하나 올린다.

# 성질

## 스터플 관계

급수의 합 범위를 가르면 곱이 다중 zeta 값의 합이 된다. 이것을 스터플 관계(stuffle relation)라 한다. 깊이 $1$ 둘의 곱은 $a,b\ge 2$ 에서

$$
\zeta(a)\zeta(b)=\zeta(a,b)+\zeta(b,a)+\zeta(a+b)
$$

이다.

증명의 요지. 좌변의 합 범위 $(m,n)$ 을 $m\gt n$, $m\lt n$, $m=n$ 으로 나누면 세 조각이 차례로 우변의 세 항이다. 깊이가 더 큰 경우에도 두 변수열을 순서를 지키며 섞고 일부를 같게 두는 모든 방법을 더하면 된다.

## 셔플 관계

반복 적분의 곱은 두 단어의 글자를 각자의 순서를 지키며 섞은 모든 단어의 합이다. 이것을 셔플 관계(shuffle relation)라 한다. $\zeta(2)$ 의 단어 $\omega_0\omega_1$ 둘을 섞으면 $\omega_0\omega_0\omega_1\omega_1$ 이 $4$ 번, $\omega_0\omega_1\omega_0\omega_1$ 이 $2$ 번 나온다. 앞의 단어는 $\zeta(3,1)$, 뒤의 단어는 $\zeta(2,2)$ 에 대응하므로 다음을 얻는다.

$$
\zeta(2)^2=4\zeta(3,1)+2\zeta(2,2)
$$

증명의 요지. 두 적분의 곱은 두 단체의 곱 위의 $4$ 겹 적분이고, 그 영역은 네 변수의 크기 순서를 정하는 방법마다 하나씩인 단체로 나뉜다. 각 단체 위의 적분이 섞은 단어 하나의 다중 zeta 값이다.

## 이중 셔플 관계

같은 곱에 두 관계를 적용하면 새 등식이 나온다. 스터플 관계는 $\zeta(2)^2=2\zeta(2,2)+\zeta(4)$ 를 주므로 셔플 관계와 비교하면 $4\zeta(3,1)=\zeta(4)$ 이고

$$
\zeta(3,1)=\frac{\zeta(4)}{4}=\frac{\pi^4}{360}
$$

이다. 두 관계가 주는 등식 전체를 이중 셔플 관계(double shuffle relations)라 한다.

## 쌍대성

반복 적분에서 $t\mapsto 1-t$ 로 치환하면 변수의 크기 순서가 뒤집히고 $\omega_0$ 과 $\omega_1$ 이 맞바뀐다. 그러므로 단어를 역순으로 읽고 두 글자를 맞바꾼 단어가 같은 값을 준다. 이것을 쌍대성(duality)이라 한다.

$\zeta(3)$ 의 단어는 $\omega_0\omega_0\omega_1$ 이고, 역순으로 읽어 글자를 바꾸면 $\omega_0\omega_1\omega_1$ 이다. 이 단어가 $\zeta(2,1)$ 에 대응하므로 $\zeta(2,1)=\zeta(3)$ 이다.

## 무게별 차원

무게 $w$ 의 다중 zeta 값이 $\mathbb Q$ 위에서 생성하는 벡터공간의 차원 $d_w$ 는 다음 점화식으로 정해지는 $D_w$ 를 넘지 않는다.

$$
\begin{aligned}
D_w&=D_{w-2}+D_{w-3}\cr
D_0&=1,\quad D_1=0,\quad D_2=1
\end{aligned}
$$

이 상한을 Goncharov 와 Terasoma 가 증명했다. 등호가 성립한다는 것이 Zagier 추측(Zagier's conjecture)이다.

무게가 섞인 등식은 알려진 관계에 들어가지 않는다. 각 무게의 값들이 서로 독립이라는 것도 Zagier 추측에 포함된다.

# 활용

- Riemann zeta 함수: 깊이 $1$ 의 값이 zeta 함수의 정수점 값이고, 스터플 관계가 그 값들의 곱을 깊이 $2$ 의 값으로 푼다.
- [Coleman 적분](coleman-integration.md): 사영직선에서 $0,1,\infty$ 를 뺀 공간의 $p$ 진 반복 적분이 [p 진 다중 zeta 값](p-adic-multiple-zeta-values.md)을 준다. [복소수](complex-numbers.md) 쪽 반복 적분 표현과 같은 꼴이다.
- [초월수](transcendental-numbers.md): $\zeta(2n)$ 이 $\pi^{2n}$ 의 유리수배이므로 초월수다. 홀수 무게의 값에는 같은 판정이 없다.

# 연관 문서

## 선수지식

- [Riemann zeta 함수](riemann-zeta.md)

## 더 알아보기

- [p 진 다중 zeta 값](p-adic-multiple-zeta-values.md)

#number_theory #analysis #complex_analysis
