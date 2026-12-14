# 다자간 계산

# 개요

**다자간 계산(secure multiparty computation)** 은 여러 사람이 각자의 비밀 입력을 서로에게 보이지 않고 그 입력들의 함숫값만 함께 계산하는 프로토콜이다. 세 사람이 각자의 연봉을 밝히지 않고 연봉의 합만 알고 싶다. 연봉을 한 사람에게 모으면 그 사람이 셋의 연봉을 전부 안다. 다자간 계산에서는 각자 자기 연봉을 무작위인 세 수의 합으로 쪼개 한 조각씩 나눠 주고, 각자 받은 조각의 합만 공개해 그 세 값을 더한다.

# 직관

세 직원이 서로의 연봉 $x_1$, $x_2$, $x_3$ 을 밝히지 않고 합을 알고 싶다. 소수 $p$ 를 연봉의 합보다 크게 잡고 모든 계산을 $\mathbb Z/p\mathbb Z$ 에서 한다.

직원 $i$ 는 무작위로 $r_{i1}$, $r_{i2}$ 를 고르고, 세 조각의 합이 $x_i$ 가 되도록 $r_{i3}$ 을 정한다.

$$
r_{i3}=x_i-r_{i1}-r_{i2}
$$

직원 $i$ 는 조각 $r_{ij}$ 를 직원 $j$ 에게 보낸다. 직원 $j$ 는 자기가 받은 세 조각을 더한 값 $y_j$ 를 공개한다.

$$
y_j=r_{1j}+r_{2j}+r_{3j}
$$

공개된 세 값을 더하면 조각 아홉 개를 모두 더한 것이 되고, 이는 세 연봉의 합이다.

$$
y_1+y_2+y_3=x_1+x_2+x_3
$$

연봉을 이렇게 무작위 수의 합으로 나누는 것은 [비밀 분산](secret-sharing.md)의 한 방법이다. 직원 $j$ 가 남에게서 받은 $r_{ij}$ 는 균등한 무작위 값이어서 $x_i$ 에 대해 아무것도 알려 주지 않는다. 공개된 $y$ 들에서 알 수 있는 것은 합과 자기 연봉뿐이다.

합 대신 곱이나 비교를 계산하려면 조각을 곱하는 방법이 있어야 한다. 그리고 한 직원이 거짓 조각을 보내면 합이 틀어지므로, 프로토콜을 따랐음을 확인하는 수단도 있어야 한다.

# 정의

## 이상 세계와 실제 세계

**이상 세계(ideal world)** 에서는 참가자가 입력을 믿을 만한 제3자에게 보내고, 제3자가 $f$ 를 계산해 결과를 돌려준다. **실제 세계(real world)** 에서는 참가자가 프로토콜 $\pi$ 를 실행한다. 공격자는 참가자 일부를 장악해 그들의 입력과 받은 메시지를 모두 본다.

프로토콜 $\pi$ 가 $f$ 를 **안전하게 계산한다(securely computes)** 는 것은 실제 세계의 모든 다항시간 공격자 $A$ 에 대해, 이상 세계의 다항시간 공격자 $S$ 가 존재해 두 세계에서 공격자의 관점과 정직한 참가자의 출력을 합친 분포가 계산적으로 구별되지 않는다는 뜻이다. $S$ 를 시뮬레이터라 한다[^1].

예. 직관 절에서 세 연봉이 $300$, $400$, $500$ 이면 이상 세계의 제3자는 세 사람에게 $1200$ 을 돌려준다. 실제 세계에서 직원 $1$ 을 장악한 공격자는 남에게서 받은 조각 $r_{21}$, $r_{31}$ 과 공개된 $y_2$, $y_3$ 을 본다. $S$ 는 $x_1=300$ 과 합 $1200$ 만 안다. $S$ 는 $r_{21}$, $r_{31}$, $y_2$ 를 균등하게 고르고, $y_3$ 은 세 공개값의 합이 $1200$ 이 되도록 정해 같은 분포를 만든다.

## 공격자의 종류

- **반정직(semi-honest).** 장악된 참가자도 프로토콜을 그대로 따르고, 공격자는 그들이 본 것에서 정보를 뽑으려 한다.
- **악의적(malicious).** 장악된 참가자가 프로토콜에서 벗어나 임의의 메시지를 보낸다.

공격자가 장악하는 참가자 수의 상한을 $t$ 로 쓴다.

예. 직관 절의 직원 $1$ 이 반정직이면 받은 조각을 모두 기록해 다른 연봉을 추측하려 한다. 악의적이면 $y_1$ 에 $100$ 을 더해 공개해 다른 두 사람이 틀린 합 $1300$ 을 얻게 만든다.

# 성질

## 조각의 곱셈

비밀 $x$ 의 덧셈 조각을 $\lbrack x\rbrack$ 로 쓴다. 덧셈 $\lbrack x\rbrack+\lbrack y\rbrack=\lbrack x+y\rbrack$ 는 각자 조각을 더하면 되지만 곱은 그렇지 않다. **Beaver 삼중쌍(Beaver triple)** 은 $c=ab$ 인 무작위 $a$, $b$ 의 조각 $\lbrack a\rbrack$, $\lbrack b\rbrack$, $\lbrack c\rbrack$ 을 미리 나눠 둔 것이다[^2]. 참가자들은 $d=x-a$ 와 $e=y-b$ 를 공개하고 다음을 계산한다.

$$
\lbrack xy\rbrack=\lbrack c\rbrack+d\thinspace\lbrack b\rbrack+e\thinspace\lbrack a\rbrack+de
$$

등식은 다음 전개에서 나온다.

$$
xy=(a+d)(b+e)=ab+db+ea+de
$$

$a$, $b$ 가 균등하므로 공개된 $d$, $e$ 는 $x$, $y$ 에 대해 아무것도 알려 주지 않는다. 삼중쌍 하나는 곱셈 하나에 한 번만 쓴다.

## 정직한 다수와 정보이론적 안전성

BGW 정리(Ben-Or–Goldwasser–Wigderson theorem). 참가자 사이에 비밀 통신로가 있다고 하자. 그러면 모든 함수는 계산 가정 없이 완전하게 안전한 프로토콜로 계산된다. 반정직 공격자에 대해서는 $t\lt n/2$ 이 조건이고, 악의적 공격자에 대해서는 $t\lt n/3$ 이 조건이다[^3].

증명의 요지. 입력을 Shamir 조각으로 나누고 함수를 덧셈과 곱셈의 회로로 쓴다. 덧셈은 조각끼리 더한다. 곱셈은 조각을 곱해 차수가 $2t$ 인 다항식의 조각을 얻고, 그것을 다시 차수 $t$ 의 조각으로 나눠 차수를 낮춘다. 악의적 공격자에 대해서는 조각이 [Reed–Solomon 부호](reed-solomon-codes.md)어이므로 $t\lt n/3$ 에서 거짓 조각을 오류로 정정한다.

## 정직하지 않은 다수

GMW 정리(Goldreich–Micali–Wigderson theorem). 트랩도어 순열(trapdoor permutation)이 존재하면, 모든 함수는 장악된 참가자 수에 제한 없이 반정직 공격자에 대해 안전하게 계산된다. 이 프로토콜의 각 메시지에 그것이 프로토콜대로 만들어졌다는 [영지식 증명](zero-knowledge-proofs.md)을 붙이면 악의적 공격자에 대해 안전해진다[^4].

반정직 프로토콜은 두 참가자 사이의 [망각 전송](oblivious-transfer.md)을 기본 단계로 쓴다. 보내는 사람이 $m_0$, $m_1$ 을 가지고 받는 사람이 $b$ 를 가질 때, 받는 사람은 $m_b$ 만 얻고 보내는 사람은 $b$ 를 알지 못한다. 망각 전송만 있으면 모든 함수의 안전한 계산이 구성된다[^5].

정직하지 않은 다수에서는 공정성(fairness)을 얻지 못한다. 공정성은 공격자가 결과를 얻으면 정직한 참가자도 결과를 얻는다는 조건이다. 두 참가자의 동전 던지기에서 어느 프로토콜이든 한쪽이 중간에 그만두어 결과를 자기 쪽으로 기울일 수 있다[^6].

# 활용

- 입찰. 2008 년 덴마크의 사탕무 거래가 참가 농가의 입찰가를 감춘 채 시장 가격을 다자간 계산으로 정했다[^7].
- 문턱 서명. 비밀키의 조각을 가진 서버들이 키를 모으지 않고 [전자서명](digital-signatures.md)을 함께 계산한다.
- 집합 교집합. 두 기관이 각자의 명단을 밝히지 않고 공통 항목만 계산한다.
- 기계학습. 여러 기관의 자료를 한곳에 모으지 않고 학습이나 추론을 조각 위에서 계산한다.

[^1]: O. Goldreich, *Foundations of Cryptography*, Vol. 2 (Cambridge University Press, 2004), 7 장.
[^2]: D. Beaver, "Efficient multiparty protocols using circuit randomization", CRYPTO 1991, LNCS 576, 420–432.
[^3]: M. Ben-Or, S. Goldwasser, A. Wigderson, "Completeness theorems for non-cryptographic fault-tolerant distributed computation", STOC 1988, 1–10.
[^4]: O. Goldreich, S. Micali, A. Wigderson, "How to play any mental game", STOC 1987, 218–229.
[^5]: J. Kilian, "Founding cryptography on oblivious transfer", STOC 1988, 20–31.
[^6]: R. Cleve, "Limits on the security of coin flips when half the processors are faulty", STOC 1986, 364–369.
[^7]: P. Bogetoft et al., "Secure multiparty computation goes live", Financial Cryptography 2009, LNCS 5628, 325–343.

# 연관 문서

## 선수지식

- [비밀 분산](secret-sharing.md)
- [영지식 증명](zero-knowledge-proofs.md)
- [망각 전송](oblivious-transfer.md)

## 더 알아보기

- [뒤섞인 회로](garbled-circuits.md)

#cryptography #complexity
