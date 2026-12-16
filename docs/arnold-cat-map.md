# Arnold 고양이 사상

# 개요

**Arnold 고양이 사상(Arnold's cat map)** 은 정사각형 위의 점 $(x,y)$ 를 $(2x+y,\thinspace x+y)$ 의 소수 부분으로 보내는 사상이다. 정사각형에 그린 원에 이 사상을 한 번 적용하면 원이 비스듬히 길게 늘어나고, 정사각형 밖으로 나간 부분은 반대편 변으로 다시 들어온다. 몇 번 되풀이하면 원은 정사각형 전체에 가는 띠로 흩어진다.

넓이가 변하지 않는데도 그림이 고르게 섞이는 이유는 이 사상의 행렬이 한 방향을 늘리고 다른 방향을 줄이는 데 있고, 그 비율은 행렬의 고윳값으로 계산한다.

# 직관

정사각형 $\lbrack 0,1)^2$ 에 중심이 $(0.3,0.3)$ 이고 반지름이 $0.2$ 인 원을 그린다. 아래 그림의 가운데는 각 점 $(x,y)$ 를 $(2x+y,\thinspace x+y)$ 로 옮긴 것이다. 정사각형은 꼭짓점이 $(0,0),(2,1),(3,2),(1,1)$ 인 평행사변형이 되고, 원은 그 안의 길쭉한 타원이 된다. 오른쪽은 두 좌표에서 정수 부분을 버려 정사각형 안으로 되돌린 것이다.

![왼쪽은 정사각형 안의 원, 가운데는 사상을 적용해 평행사변형 안의 타원이 된 것, 오른쪽은 정수 부분을 버려 정사각형 안에 두 조각으로 들어온 타원](figures/arnold-cat-map-step.svg)

평행사변형의 넓이는 $2\cdot 1-1\cdot 1=1$ 이라 정사각형과 같다. 정수 부분을 버리는 것은 평행사변형을 정수만큼 평행이동한 조각들로 잘라 정사각형에 다시 채우는 것이므로, 오른쪽 그림에서도 넓이는 그대로다. 원의 넓이는 바뀌지 않고 모양만 한 방향으로 늘어나고 다른 방향으로 줄어든다.

같은 사상을 $7\times 7$ 화소 그림에 적용한다. 화소 $(i,j)$ 를 $(2i+j,\thinspace i+j)$ 를 $7$ 로 나눈 나머지로 옮긴다. 아래 그림은 ㄴ 자 모양 그림에 이것을 여덟 번 적용한 것이다. 화소가 흩어졌다가 $n=4$ 에서 ㄴ 자를 $180^\circ$ 돌린 모양이 되고, $n=8$ 에서 처음 그림으로 돌아온다.

![7×7 화소의 ㄴ 자 그림에 사상을 0 번부터 8 번까지 적용한 아홉 그림. n = 4 에서 뒤집힌 모양, n = 8 에서 처음 모양](figures/arnold-cat-map-pixels.svg)

# 정의

## 원환면 위의 사상

정사각형 $\lbrack 0,1)^2$ 의 마주 보는 변을 이어 만든 [원환면](torus.md)을 $\mathbb T^2=\mathbb R^2/\mathbb Z^2$ 로 적는다. 두 점의 좌표 차가 정수 벡터이면 같은 점이다. 행렬 $A$ 는 다음 행렬이다.

$$
A=\begin{pmatrix}2&1\cr 1&1\end{pmatrix}
$$

**Arnold 고양이 사상** $T:\mathbb T^2\to\mathbb T^2$ 는 $T(v)=Av \bmod 1$ 이다. $A$ 의 성분이 정수이므로 $v$ 에 정수 벡터를 더해도 $Av$ 는 정수 벡터만큼만 바뀌어 $T$ 가 잘 정의된다. $\det A=1$ 이므로 역행렬 $A^{-1}$ 의 성분도 정수이고, $T$ 는 역사상 $v\mapsto A^{-1}v\bmod 1$ 을 갖는다.

직관 절에서 원의 중심 $(0.3,0.3)$ 은 $(0.9,0.6)$ 으로 간다. 원 위의 점 $(0.5,0.3)$ 은 $(1.3,0.8)$ 로 가고, 정수 부분을 버려 $(0.3,0.8)$ 이 된다. 오른쪽 그림에서 왼쪽 위 조각이 이렇게 들어온 점들이다.

## 화소 판본

양의 정수 $N$ 에 대해 화소 $(i,j)$ 를 $(2i+j,\thinspace i+j)$ 를 $N$ 으로 나눈 나머지로 보내는 사상을 $T_N$ 이라 하고, $\lbrace 0,\dots,N-1\rbrace^2$ 위의 사상으로 본다. $T_N(i,j)$ 는 $T(i/N,j/N)$ 에 $N$ 을 곱한 것이므로, 분모가 $N$ 인 점들에 $T$ 를 제한한 것이다. 직관 절의 화소 그림이 $T_7$ 이다.

# 성질

## 늘어나는 방향과 줄어드는 방향

$A$ 의 [고윳값](eigenvalues.md)은 특성다항식 $\lambda^2-3\lambda+1$ 의 근이다. 황금비 $\varphi=(1+\sqrt 5)/2$ 로 적으면 두 고윳값은 다음 값이다.

$$
\begin{gathered}
\lambda_u=\frac{3+\sqrt 5}2=\varphi^2\approx 2.618\cr
\lambda_s=\frac{3-\sqrt 5}2=\varphi^{-2}\approx 0.382
\end{gathered}
$$

$\lambda_u$ 의 고유벡터는 $(\varphi,1)$ 이고 $\lambda_s$ 의 고유벡터는 $(1,-\varphi)$ 다. $T$ 를 한 번 적용하면 첫째 방향의 길이는 $\varphi^2$ 배가 되고 둘째 방향의 길이는 $\varphi^{-2}$ 배가 된다. 직관 절의 타원은 원을 이 두 방향으로 늘이고 줄인 것이다.

두 기울기 $1/\varphi$ 와 $-\varphi$ 가 무리수이므로 원점을 지나는 두 고유방향의 직선은 원환면 위에서 닫히지 않고 $\mathbb T^2$ 에서 조밀하다. 그래서 늘어난 띠는 원환면의 어느 열린 집합과도 결국 만난다.

## 측도 보존

$\vert\det A\vert=1$ 이므로 $T$ 는 $\mathbb T^2$ 의 Lebesgue 측도를 보존한다. 측도 $\mu(E)$ 인 집합 $E$ 의 역상 $T^{-1}(E)=A^{-1}E\bmod 1$ 의 측도도 $\mu(E)$ 다.

## 혼합

$T$ 는 [혼합성](mixing.md)의 뜻에서 강혼합이다. 곧 가측집합 $E,F$ 에 대해 $n$ 을 키우면 다음 극한이 성립한다.

$$
\mu(E\cap T^{-n}F)\to\mu(E)\mu(F)
$$

증명은 지수 함수로 이루어진 기저를 쓰는 데서 시작한다. 정수 벡터 $k$ 에 대해 $e_k(v)=e^{2\pi ik\cdot v}$ 로 두면 $e_k\circ T=e_{A^{\mathsf T}k}$ 다. $k\ne 0$ 은 줄어드는 고유방향 위에 있지 않으므로(그 방향의 기울기가 무리수다) $(A^{\mathsf T})^nk$ 의 길이가 한없이 커진다. 그래서 충분히 큰 $n$ 에서 $e_j$ 와 $e_k\circ T^n$ 의 곱을 적분하면 $0$ 이다. 삼각다항식이 $L^2$ 에서 조밀하므로 일반 함수로 넘어간다.

## 주기점

$T^n$ 의 고정점은 정확히 $\vert\det(A^n-I)\vert$ 개다. $A^nv=v+m$ ($m$ 은 정수 벡터) 인 $v$ 를 세는 것이고, $A^n-I$ 가 가역이므로 그 개수는 정수 격자 $\mathbb Z^2$ 를 $A^n-I$ 로 보낸 격자의 지표 $\vert\det(A^n-I)\vert$ 와 같다. $\det A^n=1$ 이므로 다음 등식이 나온다.

$$
\vert\det(A^n-I)\vert=\mathrm{tr}(A^n)-2=\varphi^{2n}+\varphi^{-2n}-2
$$

$n=1,2,3$ 에서 $1,5,16$ 이다. $T$ 의 고정점은 원점 하나다.

주기점은 좌표가 모두 유리수인 점과 같다. $A^nv=v+m$ 을 $v$ 에 대해 풀면 정수 행렬의 역행렬을 곱하게 되므로 $v$ 의 좌표가 유리수다. 거꾸로 분모가 $N$ 인 점들은 $N^2$ 개의 유한집합이고 $T$ 가 이 집합 위의 전단사이므로 모두 주기점이다. 유리수 점은 조밀하므로 주기점은 $\mathbb T^2$ 에서 조밀하다.

## 화소 그림의 주기

[Fibonacci 수](fibonacci-numbers.md) $F_n$ 을 쓰면 다음 세 등식이 성립한다.

$$
\begin{gathered}
Q=\begin{pmatrix}1&1\cr 1&0\end{pmatrix}\cr
Q^n=\begin{pmatrix}F_{n+1}&F_n\cr F_n&F_{n-1}\end{pmatrix}\cr
A=Q^2
\end{gathered}
$$

따라서 $A^n\equiv I\pmod N$ 은 $F_{2n}\equiv 0$, $F_{2n+1}\equiv 1\pmod N$ 과 동치이고, 이것은 [Pisano 주기](pisano-period.md) $\pi(N)$ 이 $2n$ 을 나누는 것과 동치다. $N\ge 3$ 이면 $\pi(N)$ 이 짝수이므로 $T_N$ 의 주기는 $\pi(N)/2$ 다.

| N | 7 | 10 | 100 | 101 |
| --- | --- | --- | --- | --- |
| 주기 | 8 | 30 | 150 | 25 |

$\pi(7)=16$ 이고 $A^4=Q^8$ 의 성분은 $F_9=34$, $F_8=21$, $F_7=13$ 이라 $7$ 로 나눈 나머지가 $-1,0,-1$ 이다. 곧 $A^4\equiv -I\pmod 7$ 이므로 $T_7^4$ 는 화소 $(i,j)$ 를 $(-i,-j)\bmod 7$ 로 보내고, 직관 절의 $n=4$ 그림은 $180^\circ$ 돌린 모양이다. 주기는 언제나 $3N$ 이하이고, $3N$ 과 같은 것은 $N=2\cdot 5^k$ ($k\ge 1$) 일 때뿐이다[^1].

## 엔트로피

$T$ 의 [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)는 $\log\lambda_u=\log\varphi^2\approx 0.962$ 다. 원환면의 선형 자기동형사상의 엔트로피는 절댓값이 $1$ 보다 큰 고윳값들의 로그의 합이고, $A$ 에서는 $\lambda_u$ 하나다.

# 활용

- 혼합하는 변환의 예. [혼합성](mixing.md) 문서에서 강혼합의 예로 쓰고, Fourier 계수가 격자 위에서 무한히 멀어지는 것으로 상관의 감쇠를 보인다.
- 유한형 이동과 동형. R. Adler 와 B. Weiss 는 원환면을 평행사변형 몇 개로 나눈 Markov 분할(Markov partition)로 $T$ 를 [유한형 이동](shifts-of-finite-type.md)과 측도론적으로 동형인 것으로 바꾸고, 원환면의 자기동형사상 사이에서는 엔트로피가 같은 것과 동형인 것이 동치임을 보였다[^2].
- Anosov 미분동형사상(Anosov diffeomorphism)의 예. 모든 점에서 접공간이 늘어나는 방향과 줄어드는 방향으로 갈라지는 미분동형사상을 Anosov 미분동형사상이라 하고, $T$ 는 그 가장 간단한 예다. V. Arnold 와 A. Avez 가 에르고딕 이론 교재에서 고양이 그림에 이 사상을 적용한 그림을 실은 데서 이 이름이 나왔다[^3].
- 화상 뒤섞기. 화소 판본 $T_N$ 은 그림을 알아볼 수 없게 뒤섞었다가 $\pi(N)/2$ 번 만에 되돌리므로, 화상 암호화 방식에서 뒤섞는 단계로 쓴다.

[^1]: F. J. Dyson, H. Falk, "Period of a discrete cat mapping", American Mathematical Monthly 99 (1992), 603–614.
[^2]: R. L. Adler, B. Weiss, "Entropy, a complete metric invariant for automorphisms of the torus", Proceedings of the National Academy of Sciences 57 (1967), 1573–1576.
[^3]: V. I. Arnold, A. Avez, Problèmes ergodiques de la mécanique classique, Gauthier-Villars, 1967.

# 연관 문서

## 선수지식

- [혼합성](mixing.md)
- [원환면](torus.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #topology #number_theory
