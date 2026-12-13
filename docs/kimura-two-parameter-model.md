# Kimura 2 모수 모형

# 개요

**Kimura 2 모수 모형(Kimura two-parameter model)** 은 염기 치환을 두 종류로 나누어 서로 다른 빈도를 주는 DNA(deoxyribonucleic acid) 치환 모형이다. 두 종의 같은 유전자 $100$ 자리를 맞대 보니 $30$ 자리가 다르고, 그 가운데 $20$ 자리는 A 와 G 사이 또는 C 와 T 사이의 차이다. [Jukes–Cantor 모형](jukes-cantor-model.md)은 모든 치환을 같은 빈도로 두므로 이 비율을 설명하지 못한다.

Kimura 2 모수 모형은 두 종류의 차이 비율을 따로 세어 자리당 치환 수를 추정한다. 위 예에서 추정값은 $0.402$ 이다.

# 직관

A 와 G 는 퓨린(purine), C 와 T 는 피리미딘(pyrimidine)이다. 같은 무리 안의 치환(A 와 G, C 와 T)을 **전이(transition)**, 무리를 넘는 치환을 **전환(transversion)** 이라 한다. 한 염기에서 전이로 갈 곳은 하나, 전환으로 갈 곳은 둘이다. 빈도가 모두 같으면 바뀐 염기가 갈 수 있는 세 곳 가운데 전이 상대는 하나뿐이므로, 차이 가운데 전이는 $1/3$ 정도여야 한다. 위 예에서는 $30$ 가운데 $20$ 이 전이다.

그래서 전이의 빈도를 $\alpha$, 전환 하나의 빈도를 $\beta$ 로 따로 둔다. 자리의 염기가 퓨린인지 피리미딘인지만 보면, 이 구분은 전환에서만 바뀌고 빈도는 어느 쪽에서든 $2\beta$ 다. [연속시간 Markov 연쇄](continuous-time-markov-chains.md) 문서의 두 상태 닫힌 꼴에 $a=b=2\beta$ 를 넣으면, 시간 $t$ 뒤에 무리가 바뀌어 있을 확률은 다음이다.

$$
\frac12\Bigl(1-e^{-4\beta t}\Bigr)
$$

무리가 같은 경우에도 염기는 전이로 같은 무리의 상대와 오갈 수 있다. 그래서 무리가 같은 경우 가운데 염기까지 같은 비율은 $\alpha$ 가 클수록 줄어든다. 전환 비율은 $\beta$ 만으로 정해지고 전이 비율은 $\alpha$ 와 $\beta$ 에 함께 달려 있으므로, 두 비율을 따로 관측하면 $\beta$ 를 먼저 정하고 이어서 $\alpha$ 를 정할 수 있다.

# 정의

## 치환 연쇄

상태 순서를 A, G, C, T 로 둔 연속시간 Markov 연쇄로, 전이율 행렬이 다음인 것을 **Kimura 2 모수 모형** 이라 한다[^1].

$$
Q=\begin{pmatrix}-\alpha-2\beta&\alpha&\beta&\beta\cr \alpha&-\alpha-2\beta&\beta&\beta\cr \beta&\beta&-\alpha-2\beta&\alpha\cr \beta&\beta&\alpha&-\alpha-2\beta\end{pmatrix}
$$

$\alpha=\beta$ 이면 Jukes–Cantor 모형이다. 전이 빈도와 전환 빈도의 비 $\kappa=\alpha/\beta$ 를 전이·전환 비(transition/transversion ratio)라 한다.

## 진화 거리

두 서열이 시간 $T$ 전의 공통 조상에서 갈라졌으면, 한쪽 서열에서 다른 쪽 서열로 조상을 거쳐 가는 경로의 길이는 $2T$ 다. 어느 염기에서든 단위시간당 바뀌는 빈도는 $Q$ 의 대각 성분의 크기인 $\alpha+2\beta$ 이므로, 이 경로에서 자리당 치환 수의 평균은 $d=2T(\alpha+2\beta)$ 다. 이것을 **진화 거리** 라 한다. 두 서열에서 전이로 다른 자리의 비율을 $P$, 전환으로 다른 자리의 비율을 $R$ 로 적는다. 개요의 예에서 $P=0.2$, $R=0.1$ 이다.

# 성질

## 전이확률

정리. 한 염기가 시간 $t$ 뒤에 같은 염기, 전이 상대, 전환 상대 둘 가운데 하나에 있을 확률은 다음이다[^1].

$$
\begin{aligned}
p_{\mathrm{same}}(t)&=\tfrac14+\tfrac14e^{-4\beta t}+\tfrac12e^{-2(\alpha+\beta)t}\cr
p_{\mathrm{ts}}(t)&=\tfrac14+\tfrac14e^{-4\beta t}-\tfrac12e^{-2(\alpha+\beta)t}\cr
p_{\mathrm{tv}}(t)&=\tfrac12-\tfrac12e^{-4\beta t}
\end{aligned}
$$

증명의 요지. 다음 네 벡터는 $Q$ 의 고유벡터다.

$$
\begin{aligned}
u_0&=(1,1,1,1)^\top,\qquad u_1=(1,1,-1,-1)^\top\cr
u_2&=(1,-1,0,0)^\top,\qquad u_3=(0,0,1,-1)^\top
\end{aligned}
$$

$u_0$ 은 $Q$ 의 각 행의 합이 $0$ 이므로 고윳값 $0$ 을 갖는다. $Q u_1$ 의 첫 성분은 $Q$ 의 첫 행에서 퓨린 둘의 성분을 더하고 피리미딘 둘의 성분을 뺀 것이고, 나머지 성분도 같은 꼴이다.

$$
(-\alpha-2\beta)+\alpha-\beta-\beta=-4\beta
$$

그래서 $u_1$ 의 고윳값은 $-4\beta$ 다. 같은 방식으로 $Qu_2$ 의 첫 성분은 $(-\alpha-2\beta)-\alpha=-2(\alpha+\beta)$ 이고, $u_2$ 와 $u_3$ 의 고윳값은 둘 다 $-2(\alpha+\beta)$ 다.

A 에서 출발하는 분포 $e_A=(1,0,0,0)^\top$ 을 이 기저로 풀면 다음이다.

$$
e_A=\tfrac14u_0+\tfrac14u_1+\tfrac12u_2
$$

$Q$ 가 대칭이므로 $e^{tQ}$ 의 첫 행은 $e^{tQ}e_A$ 와 같고, 각 고유벡터에 $e^{\lambda t}$ 를 곱하면 다음이 된다.

$$
e^{tQ}e_A=\tfrac14u_0+\tfrac14e^{-4\beta t}u_1+\tfrac12e^{-2(\alpha+\beta)t}u_2
$$

첫 성분이 $p_{\mathrm{same}}$, 둘째 성분이 $p_{\mathrm{ts}}$ 다. 셋째와 넷째 성분은 각각 $\tfrac14-\tfrac14e^{-4\beta t}$ 이고 둘을 더하면 $p_{\mathrm{tv}}$ 다. $p_{\mathrm{tv}}$ 는 직관 절의 두 상태 계산과 같다.

## Kimura 거리

정리. 다음 식이 성립한다[^1].

$$
d=-\frac12\ln(1-2P-R)-\frac14\ln(1-2R)
$$

증명의 요지. 조상의 염기 $z$ 가 정상분포인 균등분포 $\pi_z=\tfrac14$ 를 따르고, 두 서열이 각자 시간 $T$ 동안 바뀌었다고 하자. $Q$ 가 대칭이라 $P_{zx}(T)=P_{xz}(T)$ 이므로, 두 서열의 염기가 $x$, $y$ 일 확률은 다음과 같다.

$$
\begin{aligned}
\sum_z\pi_zP_{zx}(T)P_{zy}(T)&=\tfrac14\sum_zP_{xz}(T)P_{zy}(T)\cr
&=\tfrac14P_{xy}(2T)
\end{aligned}
$$

즉 두 서열의 차이는 한 서열이 시간 $2T$ 동안 바뀐 것과 분포가 같다. 그래서 $R=p_{\mathrm{tv}}(2T)$, $P=p_{\mathrm{ts}}(2T)$ 이고, 위 정리를 넣으면 다음이 나온다.

$$
\begin{aligned}
1-2R&=e^{-8\beta T}\cr
2P+R&=1-e^{-4(\alpha+\beta)T}\cr
1-2P-R&=e^{-4(\alpha+\beta)T}
\end{aligned}
$$

둘째 줄에서는 $2P$ 와 $R$ 의 $e^{-8\beta T}$ 항이 서로 지워진다. 그래서 두 로그 항은 다음 값이다.

$$
-\tfrac14\ln(1-2R)=2\beta T,\qquad -\tfrac12\ln(1-2P-R)=2(\alpha+\beta)T
$$

두 값의 합이 $2T(\alpha+2\beta)=d$ 다.

개요의 예에서 첫 항은 $-\tfrac12\ln 0.5\approx 0.347$, 둘째 항은 $-\tfrac14\ln 0.8\approx 0.056$ 이므로 $d\approx 0.402$ 다. 같은 자료에 Jukes–Cantor 거리를 쓰면 차이 비율 $0.3$ 만 보고 $-\tfrac34\ln 0.6\approx 0.383$ 을 얻는다. 전이가 많다는 정보를 버리므로 이보다 작게 나온다.

## 전이·전환 비의 추정

두 로그 항은 각각 $2\beta T$ 와 $2(\alpha+\beta)T$ 이므로, 둘을 나누어 $T$ 를 지우면 $\kappa$ 를 얻는다. 개요의 예에서 $2\beta T=0.056$ 이므로 $\beta T\approx 0.028$ 이다. $2(\alpha+\beta)T=0.347$ 에서 $(\alpha+\beta)T\approx 0.173$ 이고, 여기서 $\beta T$ 를 빼면 $\alpha T\approx 0.146$ 이다. 그래서 $\kappa\approx 0.146/0.028\approx 5.2$ 다.

# 활용

- 거리 행렬에 기반한 계통수 추정에서 Jukes–Cantor 거리 대신 쓴다.
- 전이·전환 비 $\kappa$ 의 추정. 코돈 모형과 가능도 기반 계통 추정의 모수로 쓰인다.
- 염기 빈도와 여섯 치환 빈도를 모두 모수로 둔 일반 시간 가역 모형(general time-reversible model)의 특수 사례다.

[^1]: M. Kimura, "A simple method for estimating evolutionary rates of base substitutions through comparative studies of nucleotide sequences", *Journal of Molecular Evolution* 16 (1980), 111–120.

# 연관 문서

## 선수지식

- [Jukes–Cantor 모형](jukes-cantor-model.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
