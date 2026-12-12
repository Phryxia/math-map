# Green 초평면 제한 정리

# 개요

**Green 초평면 제한 정리(Green's hyperplane restriction theorem)** 는 동차 관계식을 건 다항식에 일차식 하나를 더 $0$ 으로 두었을 때, 한 차수에서 남는 차원이 얼마까지일 수 있는지 정하는 정리다. 변수 $x,y,z$ 에서 $x^2=0$, $xy=0$ 으로 두면 2 차에서 차원 $4$ 가 남는다. 여기에 일반적인 일차식 $\ell=0$ 을 더하면 2 차에서 몇이 남을 수 있는가.

이 정리는 $4$ 를 이항계수의 합으로 펼치고 각 항의 위 숫자에서 $1$ 을 빼 상한 $1$ 을 계산한다.

# 직관

관계식이 없으면 $S=k\lbrack x,y,z\rbrack$ 의 2 차 단항식은 여섯이다. $\ell=ax+by+cz$ 이고 $a\ne0$ 이면 $\ell=0$ 에서 $x=-(by+cz)/a$ 이므로, $\ell$ 로 나눈 환은 $k\lbrack y,z\rbrack$ 와 같고 2 차에서 $y^2,yz,z^2$ 셋이 남는다.

$I=(x^2,xy)$ 이면 2 차에서 $xz,y^2,yz,z^2$ 넷이 남는다. $x=-(by+cz)/a$ 를 넣으면 $x^2$ 와 $xy$ 는 $k\lbrack y,z\rbrack$ 의 원소가 된다. 분모를 없애려고 각각 $a^2$ 와 $-a$ 를 곱하면 다음 두 원소다.

$$
(by+cz)^2=b^2y^2+2bc\thinspace yz+c^2z^2,\qquad (by+cz)\thinspace y=b\thinspace y^2+c\thinspace yz
$$

$c\ne0$ 이면 두 원소는 일차독립이고, 2 차의 차원 $3$ 에서 $2$ 를 빼 $1$ 이 남는다. 기하로는 $I$ 의 영점이 직선 $x=0$ 이고, 일반적인 직선 $\ell=0$ 이 그것과 한 점에서 만나 차원 $1$ 이 남는다.

두 경우의 수는 같은 규칙으로 나온다. $6=\binom42$ 의 위 숫자에서 $1$ 을 빼면 $\binom32=3$ 이고, $4=\binom32+\binom11$ 의 위 숫자에서 $1$ 씩 빼면 $\binom22+\binom01=1$ 이다.

# 정의

## 아래 Macaulay 함수

$S=k\lbrack x\_1,\dots,x\_n\rbrack$, 동차 아이디얼 $I$, 몫환의 [Hilbert 함수](hilbert-functions.md) $H\_{S/I}(d)$ 와 $h$ 의 $d$ 차 Macaulay 전개는 [Macaulay 정리](macaulay-theorem.md) 문서의 것을 쓴다. 양의 정수 $h$ 의 $d$ 차 Macaulay 전개가 다음과 같을 때

$$
h=\binom{a\_d}{d}+\binom{a\_{d-1}}{d-1}+\cdots+\binom{a\_s}{s}
$$

다음 값을 정의하고 $0\_{\langle d\rangle}=0$ 으로 둔다. $m\lt r$ 이면 $\binom mr=0$ 이다.

$$
h\_{\langle d\rangle}=\binom{a\_d-1}{d}+\binom{a\_{d-1}-1}{d-1}+\cdots+\binom{a\_s-1}{s}
$$

직관 절의 두 셈이 $6\_{\langle 2\rangle}=3$ 과 $4\_{\langle 2\rangle}=1$ 이다.

## 일반적인 일차식

$k$ 가 무한체일 때, 일차식 $\ell=c\_1x\_1+\cdots+c\_nx\_n$ 의 계수 $(c\_1,\dots,c\_n)$ 가 $k^n$ 의 어떤 0 이 아닌 다항식의 영점 밖에 있으면 $\ell$ 이 **일반적(general)** 이라 한다. 직관 절에서 $a\ne0$, $c\ne0$ 이 이 조건이다.

# 성질

## 정리

정리. $k$ 가 무한체이고 $\ell$ 이 일반적인 일차식이면 모든 $d\ge1$ 에서 다음이 성립한다[^1].

$$
H\_{S/(I+\ell S)}(d)\le H\_{S/I}(d)\_{\langle d\rangle}
$$

직관 절의 두 예는 등호다. 관계식이 없을 때 $\binom{n+d-1}{d}\_{\langle d\rangle}=\binom{n+d-2}{d}$ 이고, 이것은 $n-1$ 변수 다항식환의 $d$ 차 차원이므로 등호가 성립한다.

Green 의 증명은 변수의 수 $n$ 에 대한 귀납이다[^1].

## 곱셈 완전열

$\ell$ 을 곱하는 사상에서 다음 [완전열](exact-sequences.md)이 나온다. $(I:\ell)$ 은 $\ell f\in I$ 인 $f$ 의 아이디얼이다.

$$
0\longrightarrow\bigl(S/(I:\ell)\bigr)\_{d-1}\xrightarrow{\thinspace\ell\thinspace}(S/I)\_d\longrightarrow\bigl(S/(I+\ell S)\bigr)\_d\longrightarrow0
$$

$I\subseteq(I:\ell)$ 이므로 첫 항의 차원은 $H\_{S/I}(d-1)$ 이하다. 그래서 $H\_{S/I}(d)$ 는 $H\_{S/I}(d-1)$ 과 $H\_{S/(I+\ell S)}(d)$ 의 합 이하이고, 정리가 둘째 항에 상한을 준다.

## Macaulay 정리의 증명

정리. 위 완전열과 초평면 제한 정리에서 Macaulay 정리의 부등식 $H\_{S/I}(d+1)\le H\_{S/I}(d)^{\langle d\rangle}$ 이 유도된다[^1].

증명의 요지. $h=H\_{S/I}(d)$ 라 하자. 완전열을 $d+1$ 차에 쓰면 다음이 나온다.

$$
H\_{S/I}(d+1)\le h+H\_{S/(I+\ell S)}(d+1)
$$

$S/(I+\ell S)$ 는 $n-1$ 변수 다항식환의 몫이므로 귀납 가정으로 둘째 항이 $H\_{S/(I+\ell S)}(d)^{\langle d\rangle}$ 이하이고, 초평면 제한 정리로 $H\_{S/(I+\ell S)}(d)\le h\_{\langle d\rangle}$ 이다. Macaulay 전개에서 $h+(h\_{\langle d\rangle})^{\langle d\rangle}=h^{\langle d\rangle}$ 이 다음 Pascal 항등식으로 항마다 확인된다.

$$
\binom{a}{d}+\binom{a}{d+1}=\binom{a+1}{d+1}
$$

$h=4$, $d=2$ 이면 $h\_{\langle 2\rangle}=1$, $1^{\langle 2\rangle}=1$ 이고 $4+1=5=4^{\langle 2\rangle}$ 이다.

# 활용

- Gotzmann 지속 정리. Macaulay 정리 문서의 Gotzmann 지속 정리도 Green 은 이 정리와 곱셈 완전열로 다시 증명했다. 등호 $H\_{S/I}(d+1)=H\_{S/I}(d)^{\langle d\rangle}$ 에서 위 증명의 부등식이 모두 등호가 되고, 그 등호가 $S/(I+\ell S)$ 로 내려가 변수의 수에 대한 귀납이 돈다[^1].
- [Hilbert 스킴](hilbert-scheme.md). Macaulay 정리 문서에 적은 대로 Gotzmann 지속 정리는 Hilbert 스킴을 [Grassmann 다양체](grassmannian.md)의 닫힌 부분스킴으로 구성하는 데 쓰이고, [Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md) 문서의 Gotzmann 정칙성 정리(Gotzmann's regularity theorem)와 함께 Green 의 논문에서 이 정리로 다시 증명된다[^1].

[^1]: M. Green, "Restrictions of linear series to hyperplanes, and some results of Macaulay and Gotzmann", in *Algebraic Curves and Projective Geometry* (Trento, 1988), Lecture Notes in Mathematics 1389, Springer, 1989, 76–86.

# 연관 문서

## 선수지식

- [Macaulay 정리](macaulay-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #ring_theory #algebra
