# Banach–Alaoglu 정리

# 개요

**Banach–Alaoglu 정리(Banach–Alaoglu theorem)** 는 노름 공간 $X$ 의 쌍대 $X^\ast$ 의 닫힌 단위구가 약별 위상에서 콤팩트하다는 정리다. $\ell^2$ 의 표준기저 $e_1,e_2,\dots$ 는 길이가 모두 $1$ 이지만 서로의 거리가 $\sqrt2$ 라서 노름으로 수렴하는 부분열이 없고, 무한차원에서는 유계 수열의 극한을 잡을 수 없다. 이 정리는 수렴의 뜻을 좌표마다의 수렴처럼 약하게 바꾸면 단위구에서 극한을 다시 잡을 수 있음을 보인다.

# 직관

최소화 문제에서 유계인 수열의 극한을 잡으려 한다. 유한차원에서는 [Bolzano–Weierstrass 정리](bolzano-weierstrass.md)로 유계 수열이 [수렴](limits.md)하는 부분열을 갖는다. 무한차원에서 같은 일을 $\ell^2$ 의 표준기저 $e_1,e_2,\dots$ 로 해 본다. $\Vert e_n\Vert=1$ 이므로 이 수열은 유계이지만, $n\neq m$ 이면 다음 값이 나온다.

$$
\Vert e_n-e_m\Vert=\sqrt 2
$$

그래서 어느 부분열도 Cauchy 수열이 아니고, 노름으로 재는 한 수렴하는 부분열이 없다. 단위구가 노름 위상에서 콤팩트하지 않다는 뜻이다.

노름 수렴은 모든 좌표에서 한꺼번에 가까워질 것을 요구해서 막혔다. 요구를 줄여 좌표를 하나씩 본다.

$x\in\ell^2$ 를 고정하면 $\langle x,e_n\rangle=x_n$ 이고 $\vert x_n\vert^2$ 의 합이 유한하므로 $x_n\to 0$ 이다. $e_n$ 을 $x\mapsto\langle x,e_n\rangle$ 이라는 함수로 보면, 어느 $x$ 에서든 함숫값이 $0$ 으로 간다. 함숫값마다의 수렴으로 가까움을 정하면 $e_n$ 은 $0$ 으로 가고, 이 가까움으로는 단위구가 콤팩트하다.

# 정의

## 약별 위상

$X$ 를 노름 공간, $X^\ast$ 를 유계 선형범함수 전체가 이루는 [쌍대 공간](dual-space.md)이라 한다. **약별 위상(weak-star topology)** 은 각 $x\in X$ 마다 정해지는 다음 평가 사상 $E_x$ 를 전부 연속으로 만드는 가장 거친 위상이다.

$$
\begin{gathered}
E_x:X^\ast\to\mathbb K\cr
E_x(f)=f(x)
\end{gathered}
$$

$f_0\in X^\ast$ 의 기저 근방은 유한 개 점 $x_1,\dots,x_n$ 과 $\varepsilon\gt 0$ 으로 정한 다음 집합이다.

$$
V=\lbrace f\in X^\ast\thinspace :\thinspace \vert f(x_j)-f_0(x_j)\vert\lt \varepsilon,\thinspace j=1,\dots,n\rbrace
$$

그물 $f_\alpha$ 가 $f$ 로 약별 수렴하는 것은 모든 $x\in X$ 에서 $f_\alpha(x)\to f(x)$ 인 것과 같다.

- $X=\ell^2$ 이면 $X^\ast$ 는 $f_y(x)=\langle x,y\rangle$ 꼴의 범함수들로 $\ell^2$ 와 같다. 직관 절의 계산으로 $f_{e_n}(x)=x_n\to 0$ 이므로 $f_{e_n}$ 은 $0$ 으로 약별 수렴한다. 노름으로는 $\Vert f_{e_n}\Vert=1$ 이어서 $0$ 으로 가지 않는다.
- $f_0=0$, 점 $e_1$ 하나와 $\varepsilon=1/2$ 로 정한 근방 $V$ 는 첫 좌표의 절댓값이 $1/2$ 보다 작은 $y$ 들의 $f_y$ 전체다. 이 근방에는 노름이 얼마든지 큰 $f_{100e_2}$ 도 들어 있다.

# 성질

## 단위구의 콤팩트성

$X$ 의 쌍대의 닫힌 단위구인 다음 집합은 약별 위상에서 콤팩트하다.

$$
B^\ast=\lbrace f\in X^\ast\thinspace :\thinspace \Vert f\Vert\le 1\rbrace
$$

## 증명

각 $x\in X$ 에 대해 $D_x=\lbrace c\in\mathbb K\thinspace :\thinspace \vert c\vert\le\Vert x\Vert\rbrace$ 는 콤팩트하고, 다음 곱은 [Tychonoff 정리](tychonoff-theorem.md)로 콤팩트하다.

$$
P=\prod D_x
$$

곱은 모든 $x\in X$ 에 걸친다. $\Phi(f)$ 를 $x$ 좌표가 $f(x)$ 인 $P$ 의 점으로 둔다. $\Vert f\Vert\le 1$ 이면 $\vert f(x)\vert\le\Vert x\Vert$ 이므로 $\Phi$ 는 $B^\ast$ 를 $P$ 안으로 보내고, 값이 전부 같으면 같은 범함수이므로 단사다. 약별 위상의 기저 근방이 유한 개 좌표만 제약하므로 $\Phi$ 는 곱위상의 제한과 같은 위상을 준다.

남는 것은 상 $\Phi(B^\ast)$ 가 $P$ 의 닫힌집합이라는 것이다. $P$ 의 점 $(c_x)$ 가 상에 드는 것은 모든 $x,y$ 와 스칼라 $\lambda$ 에서 다음 두 식이 성립하는 것과 같다.

$$
\begin{gathered}
c_{x+y}=c_x+c_y\cr
c_{\lambda x}=\lambda c_x
\end{gathered}
$$

각 조건은 좌표 세 개만 보는 닫힌 조건이고 닫힌집합의 교집합은 닫혀 있다. 콤팩트 공간의 닫힌 부분집합이 콤팩트하므로 $B^\ast$ 가 콤팩트하다.

## 분리가능할 때의 수열 형태

$X$ 가 분리가능이고 $\lbrace x_n\rbrace$ 이 조밀한 가산 집합이면, 다음 거리 $d$ 가 $B^\ast$ 위에서 약별 위상과 같은 위상을 준다.

$$
d(f,g)=\sum 2^{-n}\min\lbrace 1,\thinspace \vert f(x_n)-g(x_n)\vert\rbrace
$$

합은 $n=1,2,\dots$ 에 걸친다. 콤팩트 [거리 공간](metric-spaces.md)에서는 콤팩트와 점열 콤팩트가 같으므로, $X^\ast$ 의 유계 수열은 약별 수렴하는 부분열을 갖는다[^1]. $X=\ell^1$ 과 $X^\ast=\ell^\infty$ 가 그 경우다.

$X$ 가 분리가능이 아니면 점열 형태는 보장되지 않는다. 덮개로 서술한 [콤팩트성](compactness.md)은 그대로 성립한다.

## 반사성과 약한 위상

$X$ 자신의 단위구에 대해서는 자연 매장 $J:X\to X^{\ast\ast}$ 가 전사인 것, 곧 $X$ 가 [반사적](reflexive-spaces.md)인 것이 기준이다.

Kakutani 정리(Kakutani's theorem)에 따르면 $X$ 의 닫힌 단위구가 [약한 위상](weak-topology.md)에서 콤팩트한 것과 $X$ 가 반사적인 것은 동치다[^2].

반사적이면 $J$ 가 단위구를 단위구로 보내므로 $X^{\ast\ast}$ 쪽에 Banach–Alaoglu 정리를 적용한다. $L^1$ 과 $C\lbrack 0,1\rbrack$ 은 반사적이 아니므로 그 단위구는 약한 위상에서도 콤팩트하지 않다.

## 선택공리 의존

증명이 Tychonoff 정리를 거치므로 이 정리도 [선택공리](axiom-of-choice.md)에 의존한다.

# 활용

- [변분법의 직접법](direct-method.md)에서 최소화열이 유계이면 약별 수렴하는 부분열을 뽑고, 목적함수가 약별 하반연속이면 그 극한이 최소점이다. 반사적 [Banach 공간](banach-spaces.md)에서 이 논증이 미분방정식의 약해 존재 증명으로 쓰인다.
- 콤팩트 공간 $K$ 에서 $C(K)^\ast$ 가 Radon 측도들의 공간이므로([Riesz–Markov–Kakutani 표현 정리](riesz-markov-kakutani.md)), 전변동이 $1$ 이하인 측도 전체가 약별 콤팩트하다. 확률측도들의 집합도 닫혀 있어 콤팩트하다([측도](measure.md)).
- [Krein–Milman 정리](krein-milman.md)로 콤팩트 볼록집합은 극점들의 닫힌 볼록껍질이다. Banach–Alaoglu 정리가 그 콤팩트성을 공급하므로 $B^\ast$ 가 극점들로 재구성된다([볼록성](convexity.md)).
- 군 $G$ 가 평균가능(amenable)이라는 것은 $\ell^\infty(G)^\ast$ 안에 좌평행이동 불변인 평균이 있다는 뜻이다. 유한 부분집합마다 근사 불변 평균을 만들고 약별 콤팩트성으로 극한을 잡는다([평균가능군](amenable-groups.md)).

[^1]: Haim Brezis, *Functional Analysis, Sobolev Spaces and Partial Differential Equations*, Springer, 2011, 3.3 절. 약별 위상의 거리화와 분리가능 공간의 수열 형태.

[^2]: Walter Rudin, *Functional Analysis*, 2nd ed., McGraw-Hill, 1991, 정리 3.15 와 4.2 절. Banach–Alaoglu 정리의 증명과 반사성의 특징.

# 연관 문서

## 선수지식

- [Banach 공간](banach-spaces.md)
- [Tychonoff 정리](tychonoff-theorem.md)

## 더 알아보기

- [반사 공간](reflexive-spaces.md)
- [Krein–Šmulian 정리](krein-smulian-theorem.md)
- [변분법의 직접법](direct-method.md)
- [div–curl 보조정리](div-curl-lemma.md)

#functional_analysis #topology #analysis #measure_theory
